// atelier-layout.js
// v1.7.0 — 2026-12-01
// Ателье: «сцена и шаги». Перестраивает страницу из её же элементов (id и обработчики сохраняются).
// Если страница уже перестроена — ничего не делает. Если что-то не так, страница остаётся прежней,
// а причина пишется в консоль; при открытии atelier.html?debug=1 она показана красной полосой сверху.

import { t, onLanguageChange, registerDictionary } from './core/localization.js';

registerDictionary({
    en: {
        at_step_garment: '1 · GARMENT', at_step_design: '2 · DESIGN',
        at_step_help: 'HELP AND REVIEWS', at_summary: 'ORDER SUMMARY', at_next: 'NEXT →'
    },
    fr: {
        at_step_garment: '1 · VÊTEMENT', at_step_design: '2 · MOTIF',
        at_step_help: 'AIDE ET AVIS', at_summary: 'RÉCAPITULATIF', at_next: 'SUITE →'
    }
});

function build() {
    const $ = (id) => document.getElementById(id);
    const old = document.querySelector('.config-body');
    if (!old || document.querySelector('.at-grid')) return;

    // без этих элементов перестраивать нельзя: страница остаётся прежней
    const need = ['preview-frame', 'select-type', 'select-size', 'select-technique', 'select-position',
                  'input-quantity', 'order-info', 'order-price', 'btn-confirm', 'print-prev'];
    const missing = need.filter(id => !$(id));
    if (missing.length) throw new Error('на странице нет элементов: ' + missing.join(', '));

    const up = (id, sel) => { const el = $(id); return el ? el.closest(sel) : null; };
    const mk = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
    const label = (el, key, fb) => { el.dataset.k = key; el.dataset.fb = fb; el.textContent = t(key, fb); return el; };
    const pair = (a, b, cls) => {
        if (!a || !b) return a || b;
        const w = mk('div', 'at-pair' + (cls ? ' ' + cls : ''));
        w.append(a, b);
        return w;
    };
    // ---------- поведение ----------
    // пришли из Студии или космоса с фразой или картинкой — сразу «Дизайн»
    if (/[?&](phrase|inbox)=/.test(location.search)) openStep(2);
    // после выбора принта возвращаем участника к настройкам изделия и размещения в шаге 1
    const tech = $('select-technique');
    const strip = $('print-strip');
    if (strip) strip.addEventListener('click', (e) => {
        if (e.target.closest('.print-icon') && tech && tech.value !== 'embroidery') setTimeout(() => openStep(1), 250);
    });
    const file = $('file-input');
    if (file) file.addEventListener('change', () => {
        if (tech && tech.value !== 'embroidery') setTimeout(() => openStep(1), 700);
    });
    // итог заказа раскрыт на большом экране; на маленьком и невысоком свёрнут
    if (window.matchMedia('(min-width: 901px) and (min-height: 760px)').matches) sum.open = true;

    onLanguageChange(() => {
        document.querySelectorAll('[data-k]').forEach(el => { el.textContent = t(el.dataset.k, el.dataset.fb); });
    });
}

try {
    build();
} catch (e) {
    document.documentElement.classList.remove('atelier-layout-pending');
    console.error('[atelier-layout] Не удалось перестроить страницу, остаётся прежний вид:', e);
    if (/[?&]debug=1/.test(location.search) && document.body) {
        const bar = document.createElement('div');
        bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:#a02020;color:#fff;padding:8px 12px;font:12px monospace;';
        bar.textContent = 'atelier-layout: ' + (e && e.message ? e.message : e);
        document.body.appendChild(bar);
    }
}
