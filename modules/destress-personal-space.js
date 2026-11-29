/**
 * GY-GY Club — Personal Space local adapter
 * v1.4.0 — return-to-revision restores an archived work into the De-Stress work square.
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

export function initDestressPersonalSpace({ root = document.body, getWork, onRevision = () => {}, onStatus = () => {} } = {}) {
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
    const duplicate = items.some(item => work.type === 'text' ? item.type === 'text' && item.content === work.content : item.situation === work.situation && item.phrase === work.phrase);
    if (duplicate) {
      showStatus(collection === 'archive' ? 'Эта работа уже есть в «Моём архиве».' : 'Эта работа уже есть в «Закладках».');
      return;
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
        ? 'Подготовлено локально · не отправлено · ' + ({page_chat:'Чат страницы',club_chat:'Чат клуба',revision:'Возврат на доработку'}[publication.destination] || 'Действие не выбрано') + (publication.destination === 'revision' ? '' : ' · ') +
          (publication.destination === 'revision' ? '' : ({view_only:'Только просмотр',production:'Разрешено производство',club_collection:'Передача в коллекцию клуба'}[publication.rights] || 'Права не указаны'))
        : '';
      const publishForm = isArchive && publishingId === item.id
        ? '<div class="personal-space-publish-form" data-publish-form="' + escapeHtml(item.id) + '">' +
          '<div class="personal-space-publish-destinations">' +
          '<span class="personal-space-publish-label">МЕСТО / ДЕЙСТВИЕ</span>' +
          '<div class="personal-space-publish-choices">' +
          '<button type="button" class="outline-button personal-space-destination' + (!publication || publication.destination === 'page_chat' ? ' is-selected' : '') + '" data-publish-destination-choice="page_chat" aria-pressed="' + (!publication || publication.destination === 'page_chat') + '">Опубликовать в чате страницы</button>' +
          '<button type="button" class="outline-button personal-space-destination' + (publication?.destination === 'club_chat' ? ' is-selected' : '') + '" data-publish-destination-choice="club_chat" aria-pressed="' + (publication?.destination === 'club_chat') + '">Опубликовать в чате клуба</button>' +
          '<button type="button" class="outline-button personal-space-destination' + (publication?.destination === 'revision' ? ' is-selected' : '') + '" data-publish-destination-choice="revision" aria-pressed="' + (publication?.destination === 'revision') + '">Вернуть на доработку</button>' +
          '</div></div>' +
          '<label data-publish-rights-wrap="' + escapeHtml(item.id) + '"' + (publication?.destination === 'revision' ? ' hidden' : '') + '>Права и разрешения автора<select data-publish-rights="' + escapeHtml(item.id) + '">' +
          '<option value="view_only"' + (!publication || publication.rights === 'view_only' ? ' selected' : '') + '>Только просмотр</option>' +
          '<option value="production"' + (publication?.rights === 'production' ? ' selected' : '') + '>Разрешить использование в производстве</option>' +
          '<option value="club_collection"' + (publication?.rights === 'club_collection' ? ' selected' : '') + '>Передать работу в коллекцию клуба</option>' +
          '</select></label>' +
          '<div class="personal-space-publish-actions">' +
          '<button type="button" class="outline-button" data-personal-publish-save="' + escapeHtml(item.id) + '">Сохранить настройки</button>' +
          '<button type="button" class="personal-space-remove" data-personal-publish-cancel>Отмена</button>' +
          '</div>' +
          '<p class="personal-space-publish-note">Кнопки пока являются заглушками общего процесса. Выбор сохраняется на этом устройстве; отправка в чаты и возврат на доработку будут подключены через CHAT CORE и общий механизм работ.</p>' +
          '</div>'
        : '';
      return '<article class="personal-space-item">' +
        '<div class="personal-space-item-date">' + escapeHtml(date) + '</div>' +
        '<h3>' + escapeHtml(item.title || item.situation || 'Сохранённая работа') + '</h3>' +
        (item.type === 'text' ? '<p class="personal-space-work-content">' + escapeHtml(item.content) + '</p>' : (item.phrase ? '<p>' + escapeHtml(item.phrase) + '</p>' : '')) +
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
    const selectedDestination = list.querySelector('[data-publish-destination-choice].is-selected');
    const destination = selectedDestination?.dataset.publishDestinationChoice;
    const rightsControl = list.querySelector('[data-publish-rights="' + CSS.escape(id) + '"]');
    const rights = rightsControl?.value || null;
    if (!['page_chat','club_chat','revision'].includes(destination)) {
      showStatus('Выбери действие с работой.');
      return;
    }
    if (destination !== 'revision' && !['view_only','production','club_collection'].includes(rights)) {
      showStatus('Выбери разрешения автора.');
      return;
    }
    if (destination === 'revision') {
      const work = item.type === 'text'
        ? { type: 'text', title: item.title || 'Работа из Генератора', content: item.content || '', archiveId: item.id }
        : { situation: item.situation, phrase: item.phrase || '', archiveId: item.id };
      close();
      onRevision(work);
      showStatus('Работа возвращена в рабочий квадрат для доработки. Архивная версия сохранена.');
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
    const destinationChoice = event.target.closest('[data-publish-destination-choice]');
    if (destinationChoice) {
      const form = destinationChoice.closest('.personal-space-publish-form');
      form?.querySelectorAll('[data-publish-destination-choice]').forEach(button => {
        const selected = button === destinationChoice;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      const rightsWrap = form?.querySelector('[data-publish-rights-wrap]');
      if (rightsWrap) rightsWrap.hidden = destinationChoice.dataset.publishDestinationChoice === 'revision';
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
    saveTextArchive: content => {
      const text = String(content || '').trim();
      if (!text) { showStatus('Сначала напиши текст в рабочем поле Генератора.'); return; }
      save('archive', { type: 'text', title: 'Работа из Генератора', content: text });
    },
    close,
    destroy: () => root.removeEventListener('click', onClick)
  };
}
export default initDestressPersonalSpace;
