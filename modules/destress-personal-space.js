import { getCurrentLang, onLanguageChange } from '../core/localization.js';

/**
 * GY-GY Club — Personal Space local adapter
 * v1.6.4 — archive action labels render directly in the active interface language without a Russian flash or machine-translation pass.
 * Returning a work item moves it back to its source workspace; published destinations are not touched.
 * Chat delivery is not server-confirmed; archive remains local to this browser.
 */
const KEYS = {
  archive: 'gygy:destress:archive:v1',
  bookmarks: 'gygy:destress:bookmarks:v1'
};
const readItems = key => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch { return []; }
};
const writeItems = (key, items) => {
  try { localStorage.setItem(key, JSON.stringify(items)); return true; }
  catch { return false; }
};
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[char]));
const makeId = () => globalThis.crypto?.randomUUID?.() || ('work-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8));

export function initDestressPersonalSpace({ root = document.body, getWork, onRevision = () => {}, onPublishChat = () => false, onStatus = () => {} } = {}) {
  if (!root || typeof getWork !== 'function') throw new TypeError('[personal-space] root and getWork are required.');
  let activeCollection = 'archive';

  const showStatus = message => onStatus(message);
  const completeWork = () => {
    const work = getWork() || {};
    const situation = String(work.situation || '').trim();
    const phrase = String(work.phrase || '').trim();
    if (!situation) {
      showStatus('Сначала подготовь работу, которую хочешь сохранить.');
      return null;
    }
    return { situation, phrase };
  };
  const save = (collection, work) => {
    const key = KEYS[collection];
    if (!key) return false;
    const items = readItems(key);
    const duplicate = items.some(item => work.type === 'text' ? item.type === 'text' && item.content === work.content : item.situation === work.situation && item.phrase === work.phrase);
    if (duplicate) {
      showStatus(collection === 'archive' ? 'Эта работа уже есть в «Моём архиве».' : 'Эта работа уже есть в «Закладках».');
      return false;
    }
    items.unshift({
      id: makeId(),
      type: work.type || 'case_phrase',
      title: work.title || '',
      content: work.content || '',
      situation: work.situation || '',
      phrase: work.phrase || '',
      createdAt: new Date().toISOString(),
      source: location.href,
      publication: null
    });
    if (!writeItems(key, items)) {
      showStatus('Браузер не разрешил локальное сохранение. Проверь настройки хранения сайта.');
      return false;
    }
    showStatus(collection === 'archive' ? 'Работа сохранена в «Мой архив» на этом устройстве.' : 'Работа добавлена в «Закладки» на этом устройстве.');
    if (panel && !panel.hidden && activeCollection === collection) render();
    return true;
  };

  const panel = root.querySelector('#personalSpacePanel');
  const list = root.querySelector('#personalSpaceList');
  const actions = root.querySelector('#personalSpaceActions');
  const title = root.querySelector('#personalSpacePanelTitle');
  let activeItemId = null;

  function updateActiveActions() {
    if (!actions) return;
    const cards = [...(list?.querySelectorAll('[data-personal-item]') || [])];
    if (!cards.length || activeCollection !== 'archive') { actions.innerHTML = ''; return; }
    const top = list.getBoundingClientRect().top;
    const current = cards.reduce((best, card) => {
      const distance = Math.abs(card.getBoundingClientRect().top - top);
      return !best || distance < best.distance ? { card, distance } : best;
    }, null)?.card;
    activeItemId = current?.dataset.personalItem || cards[0].dataset.personalItem;
    const lang = getCurrentLang();
    const labels = lang === 'fr'
      ? ['Publier dans le chat', 'Publier dans le Club', 'Reprendre le travail', 'Supprimer']
      : ['Publish in chat', 'Publish in Club', 'Return to work', 'Delete'];
    actions.innerHTML = '<button type="button" class="outline-button notranslate" translate="no" data-personal-publish-chat="' + escapeHtml(activeItemId) + '">' + labels[0] + '</button>' +
      '<button type="button" class="outline-button notranslate" translate="no" data-personal-publish-club="' + escapeHtml(activeItemId) + '">' + labels[1] + '</button>' +
      '<button type="button" class="outline-button notranslate" translate="no" data-personal-revision="' + escapeHtml(activeItemId) + '">' + labels[2] + '</button>' +
      '<button type="button" class="personal-space-remove notranslate" translate="no" data-personal-remove="' + escapeHtml(activeItemId) + '" data-personal-collection="archive">' + labels[3] + '</button>';
  }
  list?.addEventListener('scroll', updateActiveActions, { passive: true });
  onLanguageChange(() => updateActiveActions());

  function render() {
    if (!panel || !list || !title) return;
    const isArchive = activeCollection === 'archive';
    const items = readItems(KEYS[activeCollection]);
    title.textContent = isArchive ? 'МОЙ АРХИВ' : 'ЗАКЛАДКИ';
    if (!items.length) {
      list.innerHTML = '<p class="personal-space-empty">Пока здесь ничего нет.</p>';
      if (actions) actions.innerHTML = '';
      activeItemId = null;
      return;
    }
    list.innerHTML = items.map(item => {
      const date = item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '';
      const publicationLabel = item.publication?.status === 'chat_draft_prepared'
        ? 'Черновик подготовлен для чата · публикация ещё не подтверждена'
        : item.publication?.status === 'prepared_local'
          ? 'Ранее сохранён выбор публикации · фактическая отправка не подтверждена'
          : '';
      const workBody = item.type === 'text'
        ? '<p class="personal-space-work-content">' + escapeHtml(item.content) + '</p>'
        : (item.phrase ? '<p>' + escapeHtml(item.phrase) + '</p>' : '');
      return '<article class="personal-space-item" data-personal-item="' + escapeHtml(item.id) + '">' +
        '<div class="personal-space-item-date">' + escapeHtml(date) + '</div>' +
        '<h3>' + escapeHtml(item.title || item.situation || 'Сохранённая работа') + '</h3>' +
        workBody +
        (publicationLabel ? '<p class="personal-space-publication-state">' + escapeHtml(publicationLabel) + '</p>' : '') +
        '</article>';
    }).join('');
    if (list) list.scrollTop = 0;
    updateActiveActions();
  }
  function open(collection) {
    if (!KEYS[collection]) return;
    activeCollection = collection;
    render();
    if (panel) {
      panel.hidden = false;
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  function close() {
    if (panel) panel.hidden = true;
  }
  function publishToChat(id) {
    const items = readItems(KEYS.archive);
    const item = items.find(entry => entry.id === id);
    if (!item) return;
    const opened = onPublishChat({ ...item });
    if (!opened) {
      showStatus('Не удалось открыть чат или передать в него текст. Архивная работа не изменена.');
      return;
    }
    item.publication = {
      destination: 'page_chat',
      status: 'chat_draft_prepared',
      requestedAt: new Date().toISOString()
    };
    if (!writeItems(KEYS.archive, items)) {
      showStatus('Чат открыт, но статус подготовки не удалось сохранить в архиве.');
      return;
    }
    render();
    showStatus('Чат открыт, текст подготовлен. Выбери тему и нажми «Опубликовать»; сейчас публикация работает только локально.');
  }
  function publishToClub(id) {
    if (!readItems(KEYS.archive).some(entry => entry.id === id)) return;
    showStatus('Публикация в Клубе пока не подключена. Работа остаётся в архиве.');
  }
  function returnToWork(id) {
    const items = readItems(KEYS.archive);
    const item = items.find(entry => entry.id === id);
    if (!item) return;
    const work = item.type === 'text'
      ? { type: 'text', title: item.title || 'Работа из Генератора', content: item.content || '', archiveId: item.id, source: item.source || '' }
      : { situation: item.situation, phrase: item.phrase || '', archiveId: item.id, source: item.source || '' };
    try {
      // Сначала передаём содержимое обратно в рабочую область. Если обработчик завершится ошибкой,
      // запись останется в архиве и работа не будет потеряна.
      onRevision(work);
    } catch (error) {
      showStatus('Не удалось вернуть работу в исходную область. Запись сохранена в архиве.');
      return;
    }
    const remaining = readItems(KEYS.archive).filter(entry => entry.id !== id);
    if (!writeItems(KEYS.archive, remaining)) {
      showStatus('Работа передана в рабочую область, но удалить архивную запись не удалось. Она осталась в архиве.');
      return;
    }
    close();
    if (panel && !panel.hidden) render();
    showStatus('Работа перенесена обратно в исходную рабочую область. Архивная запись снята; публикации не затронуты.');
  }

  const onClick = event => {
    const saveButton = event.target.closest('[data-personal-action]');
    if (saveButton) {
      const work = completeWork();
      if (work) save(saveButton.dataset.personalAction, work);
      return;
    }
    const openButton = event.target.closest('[data-personal-open]');
    if (openButton) { open(openButton.dataset.personalOpen); return; }
    if (event.target.closest('[data-personal-close]')) { close(); return; }
    const chatButton = event.target.closest('[data-personal-publish-chat]');
    if (chatButton) { publishToChat(chatButton.dataset.personalPublishChat); return; }
    const clubButton = event.target.closest('[data-personal-publish-club]');
    if (clubButton) { publishToClub(clubButton.dataset.personalPublishClub); return; }
    const revisionButton = event.target.closest('[data-personal-revision]');
    if (revisionButton) { returnToWork(revisionButton.dataset.personalRevision); return; }
    const removeButton = event.target.closest('[data-personal-remove]');
    if (removeButton) {
      const collection = removeButton.dataset.personalCollection;
      if (!KEYS[collection]) return;
      if (!window.confirm('Удалить эту работу из архива? Это действие нельзя отменить.')) return;
      const items = readItems(KEYS[collection]).filter(item => item.id !== removeButton.dataset.personalRemove);
      writeItems(KEYS[collection], items);
      render();
      showStatus('Запись удалена.');
    }
  };
  root.addEventListener('click', onClick);

  return {
    openArchive: () => open('archive'),
    openBookmarks: () => open('bookmarks'),
    saveArchive: () => { const work = completeWork(); if (work) save('archive', work); },
    addBookmark: () => { const work = completeWork(); if (work) save('bookmarks', work); },
    saveTextArchive: content => {
      const text = String(content || '').trim();
      if (!text) { showStatus('Сначала напиши текст в рабочем поле Генератора.'); return false; }
      const existing = readItems(KEYS.archive).some(item => item.type === 'text' && item.content === text);
      if (existing) { showStatus('Эта работа уже есть в «Моём архиве». Рабочее поле можно очистить.'); return true; }
      return save('archive', { type: 'text', title: 'Работа из Генератора', content: text });
    },
    close,
    destroy: () => root.removeEventListener('click', onClick)
  };
}
export default initDestressPersonalSpace;
