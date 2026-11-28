/**
 * modules/passport.js
 * v1.5.1 — 2026-11-29
 * Изменения: серверная выдача ID, подтверждение повторной регистрации и сохранение ключа владения.
 * Флаг страны паспорта хранится независимо от языка интерфейса и не меняется
 * при переключении языка.
 *
 * Цифровой паспорт резидента: бейдж в шапке + модальное окно с QR-кодом.
 * Переиспользуемый узел — рендерит себя в переданный container на ЛЮБОЙ
 * странице (index.html, hall.html и т.д.), не дублируется копипастой.
 *
 * Зависит от qrcode.min.js (глобальный конструктор window.QRCode),
 * подключается на странице отдельным <script> ДО импорта этого модуля.
 *
 * Данные паспорта — единый объект в Storage под ключом 'passport':
 *   { id, nickname, nicknameType, avatar, flagCountry, createdAt, ownerSecret }
 * Passport ID is issued by the server; ownerSecret is private local proof and is never displayed.
 * Замена старой схемы из отдельных ключей (gygy_id, gygy_nickname,
 * gy_user_img и т.д.) на один структурированный объект — см. CONTRACT.md,
 * core/storage.js теперь поддерживает объекты через JSON.
 */

import { on, off, emit } from '../core/eventBus.js';
import { get, getLegacy, set, remove } from '../core/storage.js';
import { applyTranslations } from '../core/localization.js';

const CLUB_NICKNAMES = [
    'БигКоин', 'Нападающий', 'Шампань', 'Магнат', 'Счастливчик',
    'Инсайдер', 'Фантом', 'Победитель', 'Капитан', 'Маэстро',
    'Прайм', 'Штурман', 'Панчер', 'Триумф', 'Оракул'
];

let boundContainer = null;
let boundOptions = {};
let unsubscribers = [];

function firstLegacyValue(keys) {
    for (const key of keys) {
        const value = getLegacy(key, '');
        if (typeof value === 'string' && value.trim()) return value;
    }
    return '';
}

function migrateLegacyPassport() {
    // Порядок ключей совпадает с приоритетом, который ранее использовал BAR.
    const id = firstLegacyValue(['gygy_id', 'gy_user_id', 'gy_trace']);
    if (!id) return null;

    const nickname = firstLegacyValue(['gygy_nickname']);
    const clubNickname = firstLegacyValue(['gygy_club_nick']);
    const avatar = firstLegacyValue(['gygy_avatar', 'gy_user_img', 'gy_user_avatar']);

    const passport = {
        id,
        nickname,
        nicknameType: nickname ? 'own' : 'club',
        clubNickname,
        avatar,
        avatarSource: 'photo',
        flagCountry: get('flagCountry', 'gb'),
        createdAt: Date.now()
    };

    // Старые ключи намеренно не удаляем: исходные данные остаются резервной копией.
    // Если запись нового объекта не удастся, возвращаем собранный объект для текущего сеанса.
    set('passport', passport);
    return passport;
}

export function hasPassport() {
    return !!getPassport();
}

export function getPassport() {
    const current = get('passport', null);
    if (current) return current;
    return migrateLegacyPassport();
}

function randomClubNickname() {
    return CLUB_NICKNAMES[Math.floor(Math.random() * CLUB_NICKNAMES.length)];
}

function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

export function generateAvatar(id) {
    const h = hashString(id);
    const shapeCount = 3 + (h % 4);
    let shapes = '';
    for (let i = 0; i < shapeCount; i++) {
        const seed = h + i * 97;
        const cx = 20 + (seed % 60);
        const cy = 20 + ((seed >> 3) % 60);
        const r = 6 + (seed % 14);
        const opacity = (0.35 + ((seed >> 5) % 65) / 100).toFixed(2);
        const isCircle = seed % 2 === 0;
        shapes += isCircle
            ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFD700" opacity="${opacity}"/>`
            : `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="#FFD700" opacity="${opacity}" transform="rotate(${seed % 360} ${cx} ${cy})"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <rect width="100" height="100" fill="#000000"/>
        ${shapes}
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
}

function randomSecret() {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function profileForRegistry(passport) {
    return {
        nickname: passport.nickname || '',
        nicknameType: passport.nicknameType || 'own',
        clubNickname: passport.clubNickname || '',
        avatarSource: passport.avatarSource || 'photo',
        flagCountry: passport.flagCountry || 'gb',
        createdAt: passport.createdAt || Date.now()
    };
}

export async function saveProfile(data = {}) {
    const existing = getPassport();
    let pending = get('passportRegistrationPending', null);

    if (!pending) {
        const nextPassport = {
            id: null,
            nickname: data.nickname ?? existing?.nickname ?? '',
            nicknameType: data.nicknameType ?? existing?.nicknameType ?? 'own',
            clubNickname: data.clubNickname || existing?.clubNickname || randomClubNickname(),
            avatar: data.avatar ?? existing?.avatar ?? '',
            avatarSource: data.avatarSource || existing?.avatarSource || 'photo',
            flagCountry: existing?.flagCountry || get('flagCountry', 'gb'),
            createdAt: Date.now()
        };

        pending = {
            requestId: crypto.randomUUID(),
            previousId: existing?.id || null,
            previousSecret: existing?.ownerSecret || '',
            legacyClaim: !!existing && !existing.ownerSecret,
            newSecret: randomSecret(),
            profile: profileForRegistry(nextPassport),
            previousProfile: existing ? profileForRegistry(existing) : {},
            localAvatar: nextPassport.avatar
        };

        // Сохраняем заявку до обращения к серверу: повтор после сетевого сбоя
        // использует тот же requestId и не создаёт второй Passport.
        if (!set('passportRegistrationPending', pending)) {
            throw new Error('Не удалось сохранить заявку на регистрацию в этом браузере.');
        }
    }

    const { supabase } = await import('../core/supabase-init.js');
    const { data: result, error } = await supabase.functions.invoke('passport-register', {
        body: {
            requestId: pending.requestId,
            previousId: pending.previousId,
            previousSecret: pending.previousSecret || null,
            legacyClaim: pending.legacyClaim === true,
            newSecret: pending.newSecret,
            profile: pending.profile,
            previousProfile: pending.previousProfile
        }
    });

    if (error || !result?.passport_id) {
        const code = result?.error || error?.message || 'REGISTRATION_FAILED';
        throw new Error(code);
    }

    const passport = {
        id: result.passport_id,
        ...pending.profile,
        avatar: pending.localAvatar ?? existing?.avatar ?? '',
        ownerSecret: pending.newSecret,
        createdAt: Date.now()
    };

    if (!set('passport', passport)) {
        throw new Error('Сервер зарегистрировал паспорт, но браузер не смог сохранить его. Нажмите «Сохранить» ещё раз.');
    }

    remove('passportRegistrationPending');
    emit('PROFILE_SAVED', passport);
    if (boundContainer) renderBadge();
    return passport;
}

function renderBadge() {
    if (!boundContainer) return;
    let badge = boundContainer.querySelector('#gy-user-badge');
    const passport = getPassport();

    if (!badge) {
        badge = document.createElement('div');
        badge.id = 'gy-user-badge';
        badge.className = 'gy-user-badge';
        badge.innerHTML = `
            <img class="badge-img" id="gy-badge-avatar">
            <span class="badge-nickname" id="gy-badge-nickname"></span>
            <img class="badge-flag" id="gy-badge-flag">
        `;
        badge.addEventListener('click', openModal);
        boundContainer.appendChild(badge);
    }

    badge.classList.toggle('gy-user-badge--header', boundOptions.placement === 'header');
    const nickname = boundContainer.querySelector('#gy-badge-nickname');
    nickname.style.display = boundOptions.showNickname ? '' : 'none';

    if (passport) {
        badge.style.display = boundOptions.placement === 'header' ? 'inline-flex' : 'block';
        boundContainer.querySelector('#gy-badge-avatar').src = passport.avatar || '';
        nickname.textContent = passport.nicknameType === 'club'
            ? (passport.clubNickname || '')
            : (passport.nickname || '');
        boundContainer.querySelector('#gy-badge-flag').src = `https://flagcdn.com/w20/${passport.flagCountry}.png`;
    } else {
        badge.style.display = 'none';
    }
}

export function openModal() {
    const passport = getPassport();
    if (!passport) return;

    let modal = document.getElementById('gy-passport-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'gy-passport-modal';
        modal.className = 'gy-passport-overlay';
        modal.innerHTML = `
            <div class="gy-passport-card">
                <div class="gy-passport-close">&times;</div>
                                <div class="gy-passport-title" data-translate="passport_title">GY-GY PASSPORT</div>
                <div class="gy-passport-id"></div>
                <div class="gy-passport-nick"></div>
                <div class="gy-passport-avatar-box"><img class="gy-passport-avatar"></div>
                <div class="gy-passport-qr-box"></div>
                <button class="gy-passport-edit" data-translate="btn_edit_passport">EDIT</button>
            </div>
        `;
               document.body.appendChild(modal);
        applyTranslations(modal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
        modal.querySelector('.gy-passport-close').addEventListener('click', closeModal);
        modal.querySelector('.gy-passport-edit').addEventListener('click', () => {
            window.location.href = 'identity.html';
        });
    }

    modal.querySelector('.gy-passport-id').textContent = passport.id;
    modal.querySelector('.gy-passport-nick').textContent =
        passport.nicknameType === 'club' ? passport.clubNickname : passport.nickname;
    modal.querySelector('.gy-passport-avatar').src = passport.avatar || '';

    const qrBox = modal.querySelector('.gy-passport-qr-box');
    qrBox.innerHTML = '';
    if (typeof window.QRCode !== 'undefined') {
        new window.QRCode(qrBox, { text: passport.id, width: 100, height: 100 });
    }

    modal.style.display = 'flex';
    requestAnimationFrame(() => { modal.style.opacity = '1'; });
}

export function closeModal() {
    const modal = document.getElementById('gy-passport-modal');
    if (!modal) return;
    modal.style.opacity = '0';
    setTimeout(() => { modal.style.display = 'none'; }, 300);
}

const MODULE_NAME = 'passport';

export function init(container, options = {}) {
    boundContainer = container;
    boundOptions = {
        placement: options.placement === 'header' ? 'header' : 'default',
        showNickname: options.showNickname === true
    };
    renderBadge();

    const handleSave = () => renderBadge();
    on('PROFILE_SAVED', handleSave);
    unsubscribers.push({ event: 'PROFILE_SAVED', handler: handleSave });

    // Смена языка интерфейса не изменяет страну в паспорте.

    emit('MODULE_INIT', { module: MODULE_NAME, at: Date.now() });
}

export function update() {
    renderBadge();
}

export function destroy() {
    unsubscribers.forEach(({ event, handler }) => off(event, handler));
    unsubscribers = [];
    boundContainer = null;
    boundOptions = {};

    emit('MODULE_DESTROY', { module: MODULE_NAME, at: Date.now() });
}

export const Passport = {
    hasPassport, getPassport, saveProfile, openModal, closeModal, init, update, destroy
};
export default Passport;
