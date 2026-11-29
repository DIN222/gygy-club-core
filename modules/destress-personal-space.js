/**
 * GY-GY Club — Personal Space local adapter
 * v1.2.0 — archive publication preferences: page chat / club chat + separate rights.
 * Local preparation only. No chat delivery or cross-device synchronization is claimed.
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

export function initDestressPersonalSpace({ root = document.body, getWork, onStatus = () => {} } = {}) {
  if (!root || typeof getWork !== 'function') throw new TypeError('[personal-space] root and getWork are required.');
  let activeCollection = 'archive';
  let publishingId = null;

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
    if (!key) return;
    const items = readItems(key);
    const duplicate = items.some(item => item.situation === work.situation && item.phrase === work.phrase);
    if (duplicate) {
      showStatus(collection === 'archive' ? 'Эта работа уже есть в «Моём архиве».' : 'Эта работа уже есть в «Закладках».');
      return;
    }
    items.unshift({
      id: makeId(),
      situation: work.situation,
      phrase: work.phrase,
      createdAt: new Date().toISOString(),
      source: location.href,
      publication: null
    });
    if (!writeItems(key, items)) {
      showStatus('Браузер не разрешил локальное сохранение. Проверь настройки хранения сайта.');
      return;
    }
    showStatus(collection === 'archive' ? 'Работа сохранена в «Мой архив» на этом устройстве.' : 'Работа добавлена в «Закладки» на этом устройстве.');
    if (panel && !panel.hidden && activeCollection === collection) render();
  };

  const panel = root.querySelector('#personalSpacePanel');
  const list = root.querySelector('#personalSpaceList');
  const title = root.querySelector('#personalSpacePanelTitle');

  function render() {
    if (!panel || !list || !title) return;
    const isArchive = activeCollection === 'archive';
    const items = readItems(KEYS[activeCollection]);
    title.textContent = isArchive ? 'МОЙ АРХИВ' : 'ЗАКЛАДКИ';
    if (!items.length) {
      list.innerHTML = '<p class="personal-space-empty">Пока здесь ничего нет.</p>';
      return;
    }
    list.innerHTML = items.map(item => {
      const date = item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '';
      const publication = item.publication;
      const publicationLabel = publication
        ? 'Подготовлено локально · не отправлено · ' + (publication.destination === 'club_chat' ? 'Чат клуба' : 'Чат страницы') + ' · ' +
          ({view_only:'Только просмотр',production:'Разрешено производство',club_collection:'Передача в коллекцию клуба'}[publication.rights] || 'Права не указаны')
        : '';
      const publishForm = isArchive && publishingId === item.id
        ? '<div class="personal-space-publish-form" data-publish-form="' + escapeHtml(item.id) + '">' +
          '<label>Куда разместить работу<select data-publish-destination="' + escapeHtml(item.id) + '">' +
          '<option value="page_chat"' + (!publication || publication.destination === 'page_chat' ? ' selected' : '') + '>В чате этой страницы</option>' +
          '<option value="club_chat"' + (publication?.destination === 'club_chat' ? ' selected' : '') + '>В чате клуба</option>' +
          '</select></label>' +
          '<label>Права и разрешения автора<select data-publish-rights="' + escapeHtml(item.id) + '">' +
          '<option value="view_only"' + (!publication || publication.rights === 'view_only' ? ' selected' : '') + '>Только просмотр</option>' +
          '<option value="production"' + (publication?.rights === 'production' ? ' selected' : '') + '>Разрешить использование в производстве</option>' +
          '<option value="club_collection"' + (publication?.rights === 'club_collection' ? ' selected' : '') + '>Передать работу в коллекцию клуба</option>' +
          '</select></label>' +
          '<div class="personal-space-publish-actions">' +
          '<button type="button" class="outline-button" data-personal-publish-save="' + escapeHtml(item.id) + '">Сохранить настройки</button>' +
          '<button type="button" class="personal-space-remove" data-personal-publish-cancel>Отмена</button>' +
          '</div>' +
          '<p class="personal-space-publish-note">Пока сохраняется только решение автора на этом устройстве. Отправка в чат и публикация в клубе будут подключены через общий CHAT CORE.</p>' +
          '</div>'
        : '';
      return '<article class="personal-space-item">' +
        '<div class="personal-space-item-date">' + escapeHtml(date) + '</div>' +
        '<h3>' + escapeHtml(item.situation) + '</h3>' +
        (item.phrase ? '<p>' + escapeHtml(item.phrase) + '</p>' : '') +
        (publicationLabel ? '<p class="personal-space-publication-state">' + escapeHtml(publicationLabel) + '</p>' : '') +
        (isArchive ? '<button type="button" class="outline-button personal-space-publish-trigger" data-personal-publish-start="' + escapeHtml(item.id) + '">' + (publication ? 'Изменить настройки публикации' : 'Опубликовать') + '</button>' : '') +
        publishForm +
        '<button type="button" class="personal-space-remove" data-personal-remove="' + escapeHtml(item.id) + '" data-personal-collection="' + activeCollection + '">Удалить</button>' +
        '</article>';
    }).join('');
  }

  function open(collection) {
    if (!KEYS[collection]) return;
    activeCollection = collection;
    publishingId = null;
    render();
    if (panel) {
      panel.hidden = false;
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  function close() {
    if (panel) panel.hidden = true;
    publishingId = null;
  }
  function savePublication(id) {
    const items = readItems(KEYS.archive);
    const item = items.find(entry => entry.id === id);
    if (!item) return;
    const destinationControl = list.querySelector('[data-publish-destination="' + CSS.escape(id) + '"]');
    const rightsControl = list.querySelector('[data-publish-rights="' + CSS.escape(id) + '"]');
    const destination = destinationControl?.value;
    const rights = rightsControl?.value;
    if (!['page_chat','club_chat'].includes(destination) || !['view_only','production','club_collection'].includes(rights)) {
      showStatus('Выбери место публикации и разрешения автора.');
      return;
    }
    item.publication = {
      destination,
      rights,
      requestedAt: new Date().toISOString(),
      status: 'prepared_local'
    };
    if (!writeItems(KEYS.archive, items)) {
      showStatus('Не удалось сохранить настройки публикации на этом устройстве.');
      return;
    }
    publishingId = null;
    render();
    showStatus('Настройки публикации сохранены. Работа ещё не отправлена в чат.');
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
    const publishStart = event.target.closest('[data-personal-publish-start]');
    if (publishStart) {
      publishingId = publishStart.dataset.personalPublishStart;
      render();
      return;
    }
    const publishSave = event.target.closest('[data-personal-publish-save]');
    if (publishSave) { savePublication(publishSave.dataset.personalPublishSave); return; }
    if (event.target.closest('[data-personal-publish-cancel]')) {
      publishingId = null;
      render();
      return;
    }
    const removeButton = event.target.closest('[data-personal-remove]');
    if (removeButton) {
      const collection = removeButton.dataset.personalCollection;
      if (!KEYS[collection]) return;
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
    close,
    destroy: () => root.removeEventListener('click', onClick)
  };
}
export default initDestressPersonalSpace;
