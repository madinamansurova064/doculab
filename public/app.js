/* global pdfjsLib, PDFLib */
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const I18N = {
  uz: {
    nav_edit: "PDF tahrirlash",
    hero_kicker: "ONLAYN PDF VOSITASI",
    hero_title: "PDF fayllarni oson tahrirlang",
    hero_sub: "PDF matnini toping va tuzating, yangi sahifa qo'shing, sahifani o'chiring va natijani yuklab oling. Barchasi bitta joyda.",
    btn_upload: "PDF yuklash",
    btn_undo: "Ortga qaytarish",
    file_none: "Fayl tanlanmagan",
    btn_add_page: "+ Sahifa qo'shish",
    btn_download: "PDF yuklab olish",
    view_title: "Hujjat ko'rinishi",
    btn_prev: "Oldingi",
    btn_next: "Keyingi",
    view_desc: "Sahifani ko'ring. Xato matnni o'ng panel orqali toping — topilganda sahifada belgilanadi.",
    empty_title: "PDF yuklanmagan",
    empty_sub: "\"PDF yuklash\" tugmasini bosing yoki faylni shu yerga tashlang.",
    side_edit_title: "Matnni tuzatish",
    menu_edit: "Matnni tuzatish",
    menu_pages: "Sahifalar",
    menu_status: "Holat",
    edit_desc: "Xato so'zni yozing, \"Topish\" bosing. Topilgan joy belgilanadi va almashtirish maydoniga kursor o'tadi.",
    label_find: "Xato/topiladigan matn",
    label_replace: "To'g'ri matn (almashtirish)",
    btn_find: "Topish",
    btn_prev_match: "Oldingi",
    btn_next_match: "Keyingi",
    btn_replace: "Shu joyni almashtirish",
    btn_replace_all: "Hammasini almashtirish",
    match_info: "Topilmalar: 0",
    pages_desc: "Yangi bo'sh sahifa qo'shing yoki joriy sahifani o'chiring.",
    btn_add_page2: "+ Bo'sh sahifa qo'shish",
    btn_delete_page: "Joriy sahifani o'chirish",
    pages_empty: "Sahifalar ro'yxati bu yerda ko'rinadi.",
    status_desc: "Bajarilgan amallar va xabarlar.",
    status_ready: "Tizim tayyor. PDF yuklang.",
    feat1_title: "Tez tahrirlash",
    feat1_desc: "Xato matnni toping va bir necha soniyada almashtiring.",
    feat2_title: "Sahifa qo'shish",
    feat2_desc: "Kerakli joyga yangi bo'sh sahifa qo'shing yoki o'chiring.",
    feat3_title: "PDF → Word",
    feat3_desc: "PDF hujjatingizni DOCX formatiga aylantirib yuklab oling.",
    footer_note: "PDF tahrirlash vositasi",
    msg_no_undo: "Ortga qaytarish uchun amal yo'q.",
    msg_undone: "Ortga qaytarildi: ",
    msg_loaded: "PDF yuklandi: ",
    msg_pages: " sahifa",
    msg_no_file: "Avval PDF yuklang.",
    msg_enter_find: "Qidiriladigan matnni kiriting.",
    msg_not_found: "Topilmadi: ",
    msg_found: "Topildi: ",
    msg_found_suffix: " ta joy. Kursor birinchi topilmaga olib borildi.",
    msg_replaced: "Almashtirildi: ",
    msg_replaced_all: "Hammasi almashtirildi: ",
    msg_same_text: "Yangi matn eski matn bilan bir xil.",
    msg_find_first: 'Avval "Topish" tugmasini bosing.',
    msg_page_added: "Yangi bo'sh sahifa qo'shildi.",
    msg_page_deleted: "Sahifa o'chirildi: ",
    msg_min_page: "Kamida 1 ta sahifa qolishi kerak.",
    msg_downloaded: "PDF yuklab olindi: ",
    msg_converting: "PDF Word (DOCX) ga aylantirilmoqda...",
    msg_converted: "Word (DOCX) tayyor: ",
    msg_docx_missing: "DOCX kutubxonasi yuklanmadi. Internetni tekshiring.",
    msg_pdf_only: "Faqat .pdf fayl yuklang.",
    msg_reading: "PDF o'qilmoqda: ",
    msg_open_error: "PDFni ochishda xatolik: ",
    msg_render_error: "Sahifani chizishda xatolik: ",
    msg_replace_error: "Almashtirishda xatolik: ",
    msg_replace_all_error: "Ommaviy almashtirishda xatolik: ",
    msg_add_page_error: "Sahifa qo'shishda xatolik: ",
    msg_delete_page_error: "Sahifani o'chirishda xatolik: ",
    msg_download_error: "Yuklab olishda xatolik: ",
    msg_convert_error: "PDF -> Word xatolik: ",
    match_prefix: "Topilmalar: ",
    match_current: " | Joriy: ",
    ph_find: "Masalan: Mansurova",
    ph_replace: "Masalan: Mansurjonova",
    page_word: "Sahifa",
    action_generic: "amal",
    action_replace: "matn almashtirish",
    action_replace_all: "hammasini almashtirish",
    action_add_page: "sahifa qo'shish",
    tool_edit: "PDF tahrirlash",
    tool_merge: "PDF birlashtirish",
    tool_split: "PDF ajratish",
    tool_compress: "PDF siqish",
    tool_pdf2word: "PDF → Word",
    tool_word2pdf: "Word → PDF",
    tool_pdf2ppt: "PDF → PowerPoint",
    tool_pdf2excel: "PDF → Excel",
    tool_ppt2pdf: "PowerPoint → PDF",
    premium_title: "Premiumga o'ting",
    premium_text: "Bepul rejada 3 ta tez tahrirlash mumkin. Cheksiz tahrirlash va PRO vositalar uchun Premium oling.",
    premium_currency: "so'm",
    premium_li1: "Cheksiz matn almashtirish",
    premium_li2: "Merge / Split / Compress",
    premium_li3: "PDF → Word va boshqa konvertatsiya",
    premium_buy: "Premium olish",
    premium_note: "Demo: to'lov ulanganda ishga tushadi.",
    tool_soon: "Tez orada",
    tool_soon_desc: "Bu vosita hozircha tayyorlanmoqda. Hozir PDF tahrirlash, Merge, Split, Compress va PDF→Word ishlaydi.",
    merge_title: "PDF birlashtirish",
    merge_desc: "2 ta yoki undan ko'p PDF faylni bitta PDFga birlashtiring.",
    merge_pick: "PDF fayllarni tanlash",
    merge_btn: "Birlashtirish",
    merge_need: "Kamida 2 ta PDF tanlang.",
    merge_done: "PDF birlashtirildi: ",
    split_title: "PDF ajratish",
    split_desc: "Sahifa oralig'ini kiriting (masalan: 1-3 yoki 2).",
    split_pick: "Ajratiladigan sahifalar",
    split_btn: "Ajratish",
    split_need: "PDF yuklang va sahifa oralig'ini kiriting.",
    split_bad: "Noto'g'ri sahifa oralig'i.",
    split_done: "PDF ajratildi: ",
    compress_title: "PDF siqish",
    compress_desc: "PDFni qayta saqlab hajmini optimallashtiradi (asosiy siqish).",
    compress_btn: "Siqish",
    compress_need: "Avval PDF yuklang.",
    compress_done: "PDF siqildi: ",
    compress_result: "Hajm: ",
    action_delete_page: "sahifa o'chirish"
  },
  ru: {
    nav_edit: "Редактировать PDF",
    hero_kicker: "ОНЛАЙН PDF ИНСТРУМЕНТ",
    hero_title: "Редактируйте PDF легко",
    hero_sub: "Находите и исправляйте текст в PDF, добавляйте новые страницы, удаляйте страницы и скачивайте результат. Всё в одном месте.",
    btn_upload: "Загрузить PDF",
    btn_undo: "Отменить",
    file_none: "Файл не выбран",
    btn_add_page: "+ Добавить страницу",
    btn_download: "Скачать PDF",
    view_title: "Просмотр документа",
    btn_prev: "Назад",
    btn_next: "Вперёд",
    view_desc: "Просмотрите страницу. Найдите ошибку через правую панель — совпадение будет выделено на странице.",
    empty_title: "PDF не загружен",
    empty_sub: "Нажмите \"Загрузить PDF\" или перетащите файл сюда.",
    side_edit_title: "Исправить текст",
    menu_edit: "Исправить текст",
    menu_pages: "Страницы",
    menu_status: "Статус",
    edit_desc: "Введите ошибочный текст и нажмите \"Найти\". Совпадение будет выделено, а курсор перейдёт в поле замены.",
    label_find: "Найти текст",
    label_replace: "Заменить на",
    btn_find: "Найти",
    btn_prev_match: "Назад",
    btn_next_match: "Далее",
    btn_replace: "Заменить",
    btn_replace_all: "Заменить все",
    match_info: "Совпадения: 0",
    pages_desc: "Добавьте пустую страницу или удалите текущую страницу.",
    btn_add_page2: "+ Добавить пустую страницу",
    btn_delete_page: "Удалить текущую страницу",
    pages_empty: "Список страниц появится здесь.",
    status_desc: "Действия и сообщения.",
    status_ready: "Система готова. Загрузите PDF.",
    feat1_title: "Быстрое редактирование",
    feat1_desc: "Находите ошибки и заменяйте текст за несколько секунд.",
    feat2_title: "Добавление страниц",
    feat2_desc: "Добавляйте новые пустые страницы или удаляйте ненужные.",
    feat3_title: "PDF → Word",
    feat3_desc: "Конвертируйте PDF в DOCX и скачайте файл.",
    footer_note: "Инструмент для редактирования PDF",
    msg_no_undo: "Нет действий для отмены.",
    msg_undone: "Отменено: ",
    msg_loaded: "PDF загружен: ",
    msg_pages: " стр.",
    msg_no_file: "Сначала загрузите PDF.",
    msg_enter_find: "Введите текст для поиска.",
    msg_not_found: "Не найдено: ",
    msg_found: "Найдено: ",
    msg_found_suffix: " совпадений. Курсор перешёл к первому.",
    msg_replaced: "Заменено: ",
    msg_replaced_all: "Заменено всего: ",
    msg_same_text: "Новый текст совпадает со старым.",
    msg_find_first: 'Сначала нажмите "Найти".',
    msg_page_added: "Добавлена новая пустая страница.",
    msg_page_deleted: "Страница удалена: ",
    msg_min_page: "Должна остаться хотя бы 1 страница.",
    msg_downloaded: "PDF скачан: ",
    msg_converting: "Конвертация PDF в Word (DOCX)...",
    msg_converted: "Word (DOCX) готов: ",
    msg_docx_missing: "Библиотека DOCX не загружена. Проверьте интернет.",
    msg_pdf_only: "Загрузите только файл .pdf.",
    msg_reading: "Чтение PDF: ",
    msg_open_error: "Ошибка открытия PDF: ",
    msg_render_error: "Ошибка отображения страницы: ",
    msg_replace_error: "Ошибка замены: ",
    msg_replace_all_error: "Ошибка массовой замены: ",
    msg_add_page_error: "Ошибка добавления страницы: ",
    msg_delete_page_error: "Ошибка удаления страницы: ",
    msg_download_error: "Ошибка скачивания: ",
    msg_convert_error: "Ошибка PDF -> Word: ",
    match_prefix: "Совпадения: ",
    match_current: " | Текущее: ",
    ph_find: "Например: Иванова",
    ph_replace: "Например: Ивановна",
    page_word: "Страница",
    action_generic: "действие",
    action_replace: "замена текста",
    action_replace_all: "замена всех",
    action_add_page: "добавление страницы",
    tool_edit: "Редактировать PDF",
    tool_merge: "Объединить PDF",
    tool_split: "Разделить PDF",
    tool_compress: "Сжать PDF",
    tool_pdf2word: "PDF → Word",
    tool_word2pdf: "Word → PDF",
    tool_pdf2ppt: "PDF → PowerPoint",
    tool_pdf2excel: "PDF → Excel",
    tool_ppt2pdf: "PowerPoint → PDF",
    premium_title: "Перейти на Premium",
    premium_text: "В бесплатном плане доступно 3 быстрых правки. Для безлимита и PRO-инструментов оформите Premium.",
    premium_currency: "сум",
    premium_li1: "Безлимитная замена текста",
    premium_li2: "Merge / Split / Compress",
    premium_li3: "PDF → Word и другие конвертации",
    premium_buy: "Получить Premium",
    premium_note: "Демо: активируется после подключения оплаты.",
    tool_soon: "Скоро",
    tool_soon_desc: "Этот инструмент пока готовится. Сейчас работают редактирование PDF, Merge, Split, Compress и PDF→Word.",
    merge_title: "Объединить PDF",
    merge_desc: "Объедините 2 или более PDF в один файл.",
    merge_pick: "Выбрать PDF файлы",
    merge_btn: "Объединить",
    merge_need: "Выберите минимум 2 PDF.",
    merge_done: "PDF объединён: ",
    split_title: "Разделить PDF",
    split_desc: "Введите диапазон страниц (например: 1-3 или 2).",
    split_pick: "Диапазон страниц",
    split_btn: "Разделить",
    split_need: "Загрузите PDF и укажите диапазон.",
    split_bad: "Неверный диапазон страниц.",
    split_done: "PDF разделён: ",
    compress_title: "Сжать PDF",
    compress_desc: "Оптимизирует размер PDF при пересохранении (базовое сжатие).",
    compress_btn: "Сжать",
    compress_need: "Сначала загрузите PDF.",
    compress_done: "PDF сжат: ",
    compress_result: "Размер: ",
    action_delete_page: "удаление страницы"
  },
  en: {
    nav_edit: "Edit PDF",
    hero_kicker: "ONLINE PDF TOOL",
    hero_title: "Edit PDF files easily",
    hero_sub: "Find and fix text in your PDF, add new pages, delete pages, and download the result. All in one place.",
    btn_upload: "Upload PDF",
    btn_undo: "Undo",
    file_none: "No file selected",
    btn_add_page: "+ Add page",
    btn_download: "Download PDF",
    view_title: "Document view",
    btn_prev: "Previous",
    btn_next: "Next",
    view_desc: "View the page. Find wrong text from the right panel — matches will be highlighted on the page.",
    empty_title: "No PDF loaded",
    empty_sub: "Click \"Upload PDF\" or drag and drop a file here.",
    side_edit_title: "Fix text",
    menu_edit: "Fix text",
    menu_pages: "Pages",
    menu_status: "Status",
    edit_desc: "Type the wrong text and click \"Find\". The match will be highlighted and the cursor will move to the replace field.",
    label_find: "Text to find",
    label_replace: "Replace with",
    btn_find: "Find",
    btn_prev_match: "Prev",
    btn_next_match: "Next",
    btn_replace: "Replace",
    btn_replace_all: "Replace all",
    match_info: "Matches: 0",
    pages_desc: "Add a blank page or delete the current page.",
    btn_add_page2: "+ Add blank page",
    btn_delete_page: "Delete current page",
    pages_empty: "The page list will appear here.",
    status_desc: "Actions and messages.",
    status_ready: "System ready. Upload a PDF.",
    feat1_title: "Quick editing",
    feat1_desc: "Find mistakes and replace text in seconds.",
    feat2_title: "Add pages",
    feat2_desc: "Add new blank pages or remove pages you don't need.",
    feat3_title: "PDF → Word",
    feat3_desc: "Convert your PDF to DOCX and download it.",
    footer_note: "PDF editing tool",
    msg_no_undo: "Nothing to undo.",
    msg_undone: "Undone: ",
    msg_loaded: "PDF loaded: ",
    msg_pages: " pages",
    msg_no_file: "Please upload a PDF first.",
    msg_enter_find: "Enter text to find.",
    msg_not_found: "Not found: ",
    msg_found: "Found: ",
    msg_found_suffix: " matches. Cursor moved to the first match.",
    msg_replaced: "Replaced: ",
    msg_replaced_all: "Replaced all: ",
    msg_same_text: "New text is the same as the old text.",
    msg_find_first: 'Click "Find" first.',
    msg_page_added: "A new blank page was added.",
    msg_page_deleted: "Page deleted: ",
    msg_min_page: "At least 1 page must remain.",
    msg_downloaded: "PDF downloaded: ",
    msg_converting: "Converting PDF to Word (DOCX)...",
    msg_converted: "Word (DOCX) ready: ",
    msg_docx_missing: "DOCX library not loaded. Check your internet connection.",
    msg_pdf_only: "Please upload a .pdf file only.",
    msg_reading: "Reading PDF: ",
    msg_open_error: "Error opening PDF: ",
    msg_render_error: "Error rendering page: ",
    msg_replace_error: "Replace error: ",
    msg_replace_all_error: "Replace all error: ",
    msg_add_page_error: "Error adding page: ",
    msg_delete_page_error: "Error deleting page: ",
    msg_download_error: "Download error: ",
    msg_convert_error: "PDF -> Word error: ",
    match_prefix: "Matches: ",
    match_current: " | Current: ",
    ph_find: "Example: Mansurova",
    ph_replace: "Example: Mansurjonova",
    page_word: "Page",
    action_generic: "action",
    action_replace: "replace text",
    action_replace_all: "replace all",
    action_add_page: "add page",
    tool_edit: "Edit PDF",
    tool_merge: "Merge PDF",
    tool_split: "Split PDF",
    tool_compress: "Compress PDF",
    tool_pdf2word: "PDF → Word",
    tool_word2pdf: "Word → PDF",
    tool_pdf2ppt: "PDF → PowerPoint",
    tool_pdf2excel: "PDF → Excel",
    tool_ppt2pdf: "PowerPoint → PDF",
    premium_title: "Go Premium",
    premium_text: "Free plan includes 3 quick edits. Get Premium for unlimited edits and PRO tools.",
    premium_currency: "UZS",
    premium_li1: "Unlimited text replacements",
    premium_li2: "Merge / Split / Compress",
    premium_li3: "PDF → Word and more conversions",
    premium_buy: "Get Premium",
    premium_note: "Demo: activates when payments are connected.",
    tool_soon: "Coming soon",
    tool_soon_desc: "This tool is coming soon. Edit PDF, Merge, Split, Compress and PDF→Word are available now.",
    merge_title: "Merge PDF",
    merge_desc: "Combine 2 or more PDF files into one.",
    merge_pick: "Select PDF files",
    merge_btn: "Merge",
    merge_need: "Select at least 2 PDF files.",
    merge_done: "PDF merged: ",
    split_title: "Split PDF",
    split_desc: "Enter a page range (e.g. 1-3 or 2).",
    split_pick: "Page range",
    split_btn: "Split",
    split_need: "Upload a PDF and enter a page range.",
    split_bad: "Invalid page range.",
    split_done: "PDF split: ",
    compress_title: "Compress PDF",
    compress_desc: "Optimizes PDF size by re-saving (basic compression).",
    compress_btn: "Compress",
    compress_need: "Upload a PDF first.",
    compress_done: "PDF compressed: ",
    compress_result: "Size: ",
    action_delete_page: "delete page"
  }
};

const state = {
  pdfBytes: null,
  pdfLibDoc: null,
  pdfJsDoc: null,
  currentPage: 1,
  totalPages: 0,
  scale: 1.4,
  pageText: new Map(),
  matches: [],
  activeMatch: -1,
  fileName: 'document.pdf',
  rendering: false,
  history: [],
  lang: 'uz',
  tool: 'edit',
  freeEditsUsed: 0,
  freeEditLimit: 3,
  premium: false
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key;
}

function showPremiumModal() {
  const m = document.getElementById('premiumModal');
  if (m) m.classList.add('open');
}
function closePremiumModal() {
  const m = document.getElementById('premiumModal');
  if (m) m.classList.remove('open');
}
function openToolModal(title, text, bodyHtml, actionsHtml) {
  document.getElementById('toolModalTitle').textContent = title;
  document.getElementById('toolModalText').textContent = text || '';
  document.getElementById('toolModalBody').innerHTML = bodyHtml || '';
  document.getElementById('toolModalActions').innerHTML = actionsHtml || '';
  document.getElementById('toolModal').classList.add('open');
}
function closeToolModal() {
  const m = document.getElementById('toolModal');
  if (m) m.classList.remove('open');
}
function canUseProAction() {
  if (state.premium) return true;
  if (state.freeEditsUsed < state.freeEditLimit) return true;
  showPremiumModal();
  return false;
}
function countProAction() {
  if (!state.premium) state.freeEditsUsed += 1;
}


const els = {
  pdfFile: document.getElementById('pdfFile'),
  fileMeta: document.getElementById('fileMeta'),
  addPageBtn: document.getElementById('addPageBtn'),
  addPageBtn2: document.getElementById('addPageBtn2'),
  deletePageBtn: document.getElementById('deletePageBtn'),
  downloadBtn: document.getElementById('downloadBtn'),
  toWordBtn: document.getElementById('toWordBtn'),
  undoBtn: document.getElementById('undoBtn'),
  prevPageBtn: document.getElementById('prevPageBtn'),
  nextPageBtn: document.getElementById('nextPageBtn'),
  pageIndicator: document.getElementById('pageIndicator'),
  viewerShell: document.getElementById('viewerShell'),
  emptyViewer: document.getElementById('emptyViewer'),
  pageStage: document.getElementById('pageStage'),
  pdfCanvas: document.getElementById('pdfCanvas'),
  textLayer: document.getElementById('textLayer'),
  markupLayer: document.getElementById('markupLayer'),
  findInput: document.getElementById('findInput'),
  replaceInput: document.getElementById('replaceInput'),
  findBtn: document.getElementById('findBtn'),
  prevMatchBtn: document.getElementById('prevMatchBtn'),
  nextMatchBtn: document.getElementById('nextMatchBtn'),
  replaceBtn: document.getElementById('replaceBtn'),
  replaceAllBtn: document.getElementById('replaceAllBtn'),
  matchInfo: document.getElementById('matchInfo'),
  pageList: document.getElementById('pageList'),
  statusLog: document.getElementById('statusLog'),
  themeToggle: document.getElementById('themeToggle'),
  themeLabel: document.getElementById('themeLabel'),
  themeIcon: document.getElementById('themeIcon'),
  menuBtn: document.getElementById('menuBtn'),
  menuDropdown: document.getElementById('menuDropdown'),
  sideTitle: document.getElementById('sideTitle'),
  langBtn: document.getElementById('langBtn'),
  langMenu: document.getElementById('langMenu'),
  langLabel: document.getElementById('langLabel')
};

function log(message, type) {
  const item = document.createElement('div');
  item.className = 'log-item ' + (type || '');
  const time = document.createElement('span');
  time.className = 'log-time';
  time.textContent = new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  item.appendChild(time);
  item.appendChild(document.createTextNode(message));
  els.statusLog.prepend(item);
}

function setFileMeta() {
  if (!state.pdfLibDoc) {
    els.fileMeta.textContent = t('file_none');
    return;
  }
  els.fileMeta.textContent = state.fileName + ' — ' + state.totalPages + t('msg_pages');
}

function pushHistory(label) {
  if (!state.pdfBytes) return;
  state.history.push({
    bytes: new Uint8Array(state.pdfBytes),
    currentPage: state.currentPage,
    fileName: state.fileName,
    label: label || t('action_generic')
  });
  if (state.history.length > 30) state.history.shift();
}

async function undo() {
  if (!state.history.length) {
    log(t('msg_no_undo'), 'error');
    return;
  }
  const prev = state.history.pop();
  state.pdfBytes = new Uint8Array(prev.bytes);
  state.fileName = prev.fileName || state.fileName;
  state.pdfLibDoc = await PDFLib.PDFDocument.load(state.pdfBytes);
  state.totalPages = state.pdfLibDoc.getPageCount();
  state.currentPage = Math.min(prev.currentPage || 1, state.totalPages || 1);
  state.matches = [];
  state.activeMatch = -1;
  state.pageText.clear();
  await reloadPdfJs();
  setFileMeta();
  updatePageIndicator();
  syncPageList();
  await renderCurrentPage();
  log(t('msg_undone') + (prev.label || t('action_generic')), 'success');
}

function updatePageIndicator() {
  els.pageIndicator.textContent = (state.totalPages ? state.currentPage : 0) + ' / ' + state.totalPages;
}

function syncPageList() {
  els.pageList.innerHTML = '';
  if (!state.pdfLibDoc || state.totalPages === 0) {
    els.pageList.innerHTML = '<div class="log-item muted">' + t('pages_empty') + '</div>';
    return;
  }
  const pages = state.pdfLibDoc.getPages();
  pages.forEach((p, i) => {
    const num = i + 1;
    const size = p.getSize();
    const item = document.createElement('div');
    item.className = 'page-item' + (num === state.currentPage ? ' active' : '');
    const left = document.createElement('span');
    left.className = 'pnum';
    left.textContent = t('page_word') + ' ' + num;
    const right = document.createElement('span');
    right.className = 'psize';
    right.textContent = Math.round(size.width) + ' x ' + Math.round(size.height);
    item.appendChild(left);
    item.appendChild(right);
    item.addEventListener('click', () => goToPage(num));
    els.pageList.appendChild(item);
  });
}

async function loadPdfBytes(bytes, fileName) {
  state.pdfBytes = new Uint8Array(bytes);
  state.fileName = fileName || 'document.pdf';
  state.pdfLibDoc = await PDFLib.PDFDocument.load(state.pdfBytes);
  state.totalPages = state.pdfLibDoc.getPageCount();
  state.currentPage = 1;
  state.matches = [];
  state.activeMatch = -1;
  state.pageText.clear();
  state.history = [];
  await reloadPdfJs();
  setFileMeta();
  updatePageIndicator();
  syncPageList();
  await renderCurrentPage();
  log(t('msg_loaded') + state.fileName + ' (' + state.totalPages + t('msg_pages') + ')', 'success');
}

async function reloadPdfJs() {
  // pdf.js takes ownership of the buffer in some cases; pass a copy
  const copy = new Uint8Array(state.pdfBytes);
  const loadingTask = pdfjsLib.getDocument({ data: copy });
  state.pdfJsDoc = await loadingTask.promise;
  state.totalPages = state.pdfJsDoc.numPages;
}

async function ensurePageText(pageNum) {
  if (state.pageText.has(pageNum)) return state.pageText.get(pageNum);
  const page = await state.pdfJsDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale: 1 }); // PDF units
  const content = await page.getTextContent();
  const items = content.items
    .filter(it => it.str && it.str.length > 0)
    .map((it) => {
      const tx = it.transform; // [a,b,c,d,e,f]
      const fontSize = Math.hypot(tx[2], tx[3]) || Math.abs(tx[0]) || 10;
      const x = tx[4];
      const y = tx[5]; // baseline in PDF coords (bottom-left origin)
      const width = (it.width || 0); // in PDF units
      const height = fontSize;
      return {
        str: it.str,
        x,
        y,
        width: width > 0 ? width : it.str.length * fontSize * 0.5,
        height,
        fontSize,
        fontName: it.fontName || ''
      };
    });

  // sort roughly by reading order (top to bottom, left to right)
  items.sort((a, b) => {
    const dy = b.y - a.y;
    if (Math.abs(dy) > 4) return dy;
    return a.x - b.x;
  });

  // build joined string and segment map
  let joined = '';
  const segments = [];
  items.forEach((item, idx) => {
    const start = joined.length;
    joined += item.str;
    const end = joined.length;
    segments.push({ itemIndex: idx, start, end });
    // add space separator between items (not always accurate, but helps matching)
    if (idx < items.length - 1) {
      joined += ' ';
    }
  });

  const info = { items, joined, segments, pageHeight: viewport.height, pageWidth: viewport.width };
  state.pageText.set(pageNum, info);
  return info;
}

function rectsForMatch(pageInfo, matchStart, matchEnd) {
  // find segments overlapping [matchStart, matchEnd) in the joined string
  // joined includes extra spaces we inserted; account for them
  const rects = [];
  let cursor = 0;
  for (let i = 0; i < pageInfo.items.length; i++) {
    const item = pageInfo.items[i];
    const segStart = cursor;
    const segEnd = cursor + item.str.length;
    // overlap?
    const overlapStart = Math.max(segStart, matchStart);
    const overlapEnd = Math.min(segEnd, matchEnd);
    if (overlapEnd > overlapStart) {
      // compute partial rect if match is inside the item
      const charCount = item.str.length || 1;
      const before = overlapStart - segStart;
      const inside = overlapEnd - overlapStart;
      const charW = item.width / charCount;
      rects.push({
        x: item.x + before * charW,
        y: item.y,
        width: Math.max(inside * charW, charW * 0.5),
        height: item.height,
        fontSize: item.fontSize
      });
    }
    cursor = segEnd;
    if (i < pageInfo.items.length - 1) cursor += 1; // the space
    if (cursor > matchEnd) break;
  }
  // merge adjacent rects on same line
  if (rects.length === 0) return rects;
  const merged = [rects[0]];
  for (let i = 1; i < rects.length; i++) {
    const last = merged[merged.length - 1];
    const r = rects[i];
    if (Math.abs(r.y - last.y) < 3) {
      const minX = Math.min(last.x, r.x);
      const maxX = Math.max(last.x + last.width, r.x + r.width);
      last.x = minX;
      last.width = maxX - minX;
      last.height = Math.max(last.height, r.height);
      last.fontSize = Math.max(last.fontSize, r.fontSize);
    } else {
      merged.push(r);
    }
  }
  return merged;
}

async function buildMatches(query) {
  const q = (query || '').trim();
  state.matches = [];
  state.activeMatch = -1;
  if (!q || !state.pdfJsDoc) return;
  const qLower = q.toLowerCase();

  for (let pageNum = 1; pageNum <= state.totalPages; pageNum++) {
    const info = await ensurePageText(pageNum);
    const hay = info.joined.toLowerCase();
    let pos = 0;
    while (pos < hay.length) {
      const found = hay.indexOf(qLower, pos);
      if (found === -1) break;
      const rects = rectsForMatch(info, found, found + q.length);
      state.matches.push({
        pageNum,
        start: found,
        end: found + q.length,
        text: info.joined.slice(found, found + q.length),
        rects
      });
      pos = found + q.length;
    }
  }
}

function updateMatchInfo() {
  const total = state.matches.length;
  const active = state.activeMatch >= 0 ? state.activeMatch + 1 : 0;
  els.matchInfo.textContent = t('match_prefix') + total + (total ? t('match_current') + active + '/' + total : '');
}

function clearMarkup() {
  els.markupLayer.innerHTML = '';
}

function drawMatches() {
  clearMarkup();
  if (!state.pdfJsDoc) return;
  // draw matches for current page
  state.matches.forEach((m, idx) => {
    if (m.pageNum !== state.currentPage) return;
    m.rects.forEach((r) => {
      const el = document.createElement('div');
      el.className = 'match-highlight' + (idx === state.activeMatch ? ' active' : '');
      // convert PDF coords to viewport coords
      const vp = state._viewport;
      if (!vp) return;
      const [x1, y1] = vp.convertToViewportPoint(r.x, r.y);
      const [x2, y2] = vp.convertToViewportPoint(r.x + r.width, r.y + r.height);
      const left = Math.min(x1, x2);
      const top = Math.min(y1, y2);
      const width = Math.abs(x2 - x1);
      const height = Math.abs(y2 - y1);
      el.style.left = left + 'px';
      el.style.top = top + 'px';
      el.style.width = width + 'px';
      el.style.height = height + 'px';
      els.markupLayer.appendChild(el);
    });
  });
}

async function renderCurrentPage() {
  if (!state.pdfJsDoc || state.rendering) return;
  state.rendering = true;
  try {
    els.emptyViewer.style.display = 'none';
    els.pageStage.style.display = 'inline-block';
    const page = await state.pdfJsDoc.getPage(state.currentPage);
    const viewport = page.getViewport({ scale: state.scale });
    state._viewport = viewport;
    const canvas = els.pdfCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    canvas.style.width = Math.floor(viewport.width) + 'px';
    canvas.style.height = Math.floor(viewport.height) + 'px';
    els.textLayer.style.width = canvas.style.width;
    els.textLayer.style.height = canvas.style.height;
    els.markupLayer.style.width = canvas.style.width;
    els.markupLayer.style.height = canvas.style.height;

    await page.render({ canvasContext: ctx, viewport }).promise;

    // render text layer (for selection visuals / accessibility)
    els.textLayer.innerHTML = '';
    const textContent = await page.getTextContent();
    pdfjsLib.renderTextLayer({
      textContentSource: textContent,
      container: els.textLayer,
      viewport,
      textDivs: []
    });

    drawMatches();
    updatePageIndicator();
    syncPageList();
  } catch (err) {
    console.error(err);
    log(t('msg_render_error') + err.message, 'error');
  } finally {
    state.rendering = false;
  }
}

async function goToPage(num) {
  if (!state.pdfJsDoc) return;
  const n = Math.max(1, Math.min(state.totalPages, num));
  state.currentPage = n;
  await renderCurrentPage();
}

async function findMatches() {
  const q = els.findInput.value;
  if (!state.pdfJsDoc) { log(t('msg_no_file'), 'error'); return; }
  if (!q.trim()) { log(t('msg_enter_find'), 'error'); return; }
  await buildMatches(q);
  updateMatchInfo();
  if (state.matches.length === 0) {
    clearMarkup();
    log(t('msg_not_found') + '"' + q + '"', 'error');
    return;
  }
  state.activeMatch = 0;
  const m = state.matches[0];
  await goToPage(m.pageNum);
  drawMatches();
  scrollActiveMatchIntoView();
  focusReplaceInput();
  log(t('msg_found') + state.matches.length + t('msg_found_suffix'), 'success');
}

function scrollActiveMatchIntoView() {
  const active = els.markupLayer.querySelector('.match-highlight.active');
  if (active) {
    active.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });
  }
}

function focusReplaceInput() {
  // "cursor goes to wrong place" -> focus replace input so user can type correction
  els.replaceInput.focus();
  els.replaceInput.select();
}

async function nextMatch() {
  if (state.matches.length === 0) { await findMatches(); return; }
  state.activeMatch = (state.activeMatch + 1) % state.matches.length;
  const m = state.matches[state.activeMatch];
  if (m.pageNum !== state.currentPage) await goToPage(m.pageNum);
  else drawMatches();
  drawMatches();
  updateMatchInfo();
  scrollActiveMatchIntoView();
  focusReplaceInput();
}

async function prevMatch() {
  if (state.matches.length === 0) { await findMatches(); return; }
  state.activeMatch = (state.activeMatch - 1 + state.matches.length) % state.matches.length;
  const m = state.matches[state.activeMatch];
  if (m.pageNum !== state.currentPage) await goToPage(m.pageNum);
  else drawMatches();
  drawMatches();
  updateMatchInfo();
  scrollActiveMatchIntoView();
  focusReplaceInput();
}

async function applyReplacementToMatch(matchIndex) {
  const replacement = els.replaceInput.value;
  const m = state.matches[matchIndex];
  if (!m) return false;
  if (replacement === undefined) return false;

  const pdfDoc = state.pdfLibDoc;
  const pages = pdfDoc.getPages();
  const page = pages[m.pageNum - 1];
  if (!page) return false;

  const font = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(PDFLib.StandardFonts.HelveticaBold);

  // cover and redraw each rect
  for (const r of m.rects) {
    const pad = 1.5;
    const rectX = r.x - pad;
    const rectY = r.y - (r.height * 0.2) - pad; // baseline adjustment
    const rectW = r.width + pad * 2;
    const rectH = r.height * 1.25 + pad * 2;

    // white cover
    page.drawRectangle({
      x: rectX,
      y: rectY,
      width: rectW,
      height: rectH,
      color: PDFLib.rgb(1, 1, 1),
      borderColor: undefined,
    });
  }

  // draw replacement text at first rect position
  const first = m.rects[0];
  if (first) {
    const fontSize = Math.max(6, Math.min(first.fontSize, 72));
    // pick font based on size heuristic
    const usedFont = font;
    page.drawText(replacement, {
      x: first.x,
      y: first.y,
      size: fontSize,
      font: usedFont,
      color: PDFLib.rgb(0, 0, 0),
    });
  }

  return true;
}

async function commitPdfChanges(message) {
  state.pdfBytes = await state.pdfLibDoc.save();
  state.pdfLibDoc = await PDFLib.PDFDocument.load(state.pdfBytes);
  state.totalPages = state.pdfLibDoc.getPageCount();
  state.pageText.clear();
  await reloadPdfJs();
  setFileMeta();
  updatePageIndicator();
  syncPageList();
  if (message) log(message, 'success');
}

async function replaceCurrent() {
  if (!state.pdfJsDoc) { log(t('msg_no_file'), 'error'); return; }
  if (state.matches.length === 0) { log(t('msg_find_first'), 'error'); return; }
  if (!canUseProAction()) return;
  if (state.activeMatch < 0) state.activeMatch = 0;
  const m = state.matches[state.activeMatch];
  if (!m) return;

  const oldText = m.text;
  const newText = els.replaceInput.value;
  if (newText === oldText) { log(t('msg_same_text'), 'error'); return; }

  try {
    pushHistory(t('action_replace'));
    await applyReplacementToMatch(state.activeMatch);
    await commitPdfChanges(t('msg_replaced') + '"' + oldText + '" -> "' + newText + '" (' + t('page_word').toLowerCase() + ' ' + m.pageNum + ')');
    countProAction();
    // re-run search to refresh positions
    const q = els.findInput.value;
    if (q.trim()) {
      await buildMatches(q);
      if (state.matches.length > 0) {
        state.activeMatch = Math.min(state.activeMatch, state.matches.length - 1);
        const nm = state.matches[state.activeMatch];
        await goToPage(nm.pageNum);
      } else {
        state.activeMatch = -1;
        await renderCurrentPage();
      }
      updateMatchInfo();
      drawMatches();
    } else {
      await renderCurrentPage();
    }
  } catch (err) {
    console.error(err);
    log(t('msg_replace_error') + err.message, 'error');
  }
}

async function replaceAll() {
  if (!state.pdfJsDoc) { log(t('msg_no_file'), 'error'); return; }
  if (!canUseProAction()) return;
  if (state.matches.length === 0) { await findMatches(); }
  if (state.matches.length === 0) return;

  const newText = els.replaceInput.value;
  const q = els.findInput.value;
  if (newText === q) { log(t('msg_same_text'), 'error'); return; }

  try {
    pushHistory(t('action_replace_all'));
    // group by page to reduce saves; but easier to just apply all then save once
    // Need to apply in reverse order within each page to not mess positions? we use original positions from text layer.
    // Since we rebuild after save, it's fine to apply all on current pdfLibDoc in one pass.
    // But matches were computed against current pdf.js text; coordinates are from that state. Apply all, then commit once.
    // Apply per page, reverse order by start index so earlier rects not affected (positions don't shift in PDF, we just overlay).
    const byPage = new Map();
    state.matches.forEach((m, idx) => {
      if (!byPage.has(m.pageNum)) byPage.set(m.pageNum, []);
      byPage.get(m.pageNum).push({ ...m, idx });
    });

    let count = 0;
    for (const [pageNum, list] of byPage.entries()) {
      // reverse by start to be safe
      list.sort((a, b) => b.start - a.start);
      for (const m of list) {
        await applyReplacementToMatch(state.matches[m.idx]);
        count++;
      }
    }

    await commitPdfChanges(t('msg_replaced_all') + count + ' ("' + q + '" -> "' + newText + '")');
    countProAction();
    await buildMatches(q);
    state.activeMatch = state.matches.length ? 0 : -1;
    updateMatchInfo();
    await renderCurrentPage();
  } catch (err) {
    console.error(err);
    log(t('msg_replace_all_error') + err.message, 'error');
  }
}

async function addBlankPage() {
  if (!state.pdfLibDoc) { log(t('msg_no_file'), 'error'); return; }
  try {
    pushHistory(t('action_add_page'));
    const pages = state.pdfLibDoc.getPages();
    let width = 595.28; // A4
    let height = 841.89;
    if (pages.length > 0) {
      const last = pages[state.currentPage - 1] || pages[pages.length - 1];
      const size = last.getSize();
      width = size.width;
      height = size.height;
    }
    state.pdfLibDoc.addPage([width, height]);
    await commitPdfChanges(t('msg_page_added'));
    await goToPage(state.totalPages);
  } catch (err) {
    console.error(err);
    log(t('msg_add_page_error') + err.message, 'error');
  }
}

async function deleteCurrentPage() {
  if (!state.pdfLibDoc) { log(t('msg_no_file'), 'error'); return; }
  if (state.totalPages <= 1) { log(t('msg_min_page'), 'error'); return; }
  try {
    pushHistory(t('action_delete_page'));
    const idx = state.currentPage - 1;
    state.pdfLibDoc.removePage(idx);
    await commitPdfChanges(t('msg_page_deleted') + (idx + 1));
    state.currentPage = Math.min(state.currentPage, state.totalPages);
    await goToPage(state.currentPage);
  } catch (err) {
    console.error(err);
    log(t('msg_delete_page_error') + err.message, 'error');
  }
}

async function convertToWord() {
  if (!state.pdfJsDoc) { log(t('msg_no_file'), 'error'); return; }
  const docxLib = window.docx;
  if (!docxLib) { log(t('msg_docx_missing'), 'error'); return; }
  try {
    log(t('msg_converting'));
    const { Document, Packer, Paragraph, TextRun, HeadingLevel } = docxLib;
    const children = [];

    for (let pageNum = 1; pageNum <= state.totalPages; pageNum++) {
      const info = await ensurePageText(pageNum);
      // group items by lines based on y coordinate
      const items = [...info.items].sort((a, b) => {
        const dy = b.y - a.y;
        if (Math.abs(dy) > 4) return dy;
        return a.x - b.x;
      });
      const lines = [];
      let currentLine = [];
      let lastY = null;
      for (const it of items) {
        if (lastY === null || Math.abs(it.y - lastY) <= 4) {
          currentLine.push(it);
        } else {
          lines.push(currentLine);
          currentLine = [it];
        }
        lastY = it.y;
      }
      if (currentLine.length) lines.push(currentLine);

      if (pageNum > 1) {
        children.push(new Paragraph({ children: [new TextRun({ text: '', break: 1 })], pageBreakBefore: true }));
      }

      if (lines.length === 0) {
        children.push(new Paragraph({ children: [new TextRun({ text: '' })] }));
        continue;
      }

      for (const line of lines) {
        const text = line.map(x => x.str).join(' ').replace(/\s+/g, ' ').trim();
        if (!text) {
          children.push(new Paragraph({ children: [new TextRun({ text: '' })] }));
          continue;
        }
        const maxFont = Math.max(...line.map(x => x.fontSize || 11));
        const isHeading = maxFont >= 15 && text.length < 120;
        children.push(new Paragraph({
          spacing: { after: 180, line: 276 },
          children: [new TextRun({
            text,
            size: Math.round((isHeading ? Math.min(maxFont, 20) : 11) * 2),
            bold: isHeading,
            font: 'Times New Roman'
          })]
        }));
      }
    }

    if (children.length === 0) {
      children.push(new Paragraph({ children: [new TextRun({ text: '' })] }));
    }

    const doc = new Document({
      sections: [{ properties: {}, children }]
    });
    const blob = await Packer.toBlob(doc);
    const base = (state.fileName || 'document.pdf').replace(/\.pdf$/i, '');
    const outName = base + '.docx';
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = outName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    log(t('msg_converted') + outName, 'success');
  } catch (err) {
    console.error(err);
    log(t('msg_convert_error') + err.message, 'error');
  }
}

async function downloadPdf() {
  if (!state.pdfLibDoc) { log(t('msg_no_file'), 'error'); return; }
  try {
    const bytes = await state.pdfLibDoc.save();
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const base = (state.fileName || 'document.pdf').replace(/\.pdf$/i, '');
    a.href = url;
    a.download = base + '-tahrirlangan.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    log(t('msg_downloaded') + a.download, 'success');
  } catch (err) {
    console.error(err);
    log(t('msg_download_error') + err.message, 'error');
  }
}

async function handleFile(file) {
  if (!file) return;
  if (!/\.pdf$/i.test(file.name)) {
    log(t('msg_pdf_only'), 'error');
    return;
  }
  try {
    log(t('msg_reading') + file.name);
    const buf = await file.arrayBuffer();
    await loadPdfBytes(buf, file.name);
  } catch (err) {
    console.error(err);
    log(t('msg_open_error') + err.message, 'error');
  }
}

function applyTheme(theme) {
  const night = theme === 'night';
  document.body.classList.toggle('theme-night', night);
  if (els.themeLabel) els.themeLabel.textContent = night ? 'Kun' : 'Tun';
  if (els.themeIcon) els.themeIcon.textContent = night ? '☀' : '☾';
  try { localStorage.setItem('doculab-theme', night ? 'night' : 'day'); } catch {}
}

function initTheme() {
  let saved = 'day';
  try { saved = localStorage.getItem('doculab-theme') || 'day'; } catch {}
  applyTheme(saved);
}

function toggleTheme() {
  const isNight = document.body.classList.contains('theme-night');
  applyTheme(isNight ? 'day' : 'night');
}

function getActiveSection() {
  const active = document.querySelector('.menu-item[data-section].active');
  return active ? active.dataset.section : 'edit';
}

function setSideSection(name) {
  const sections = ['edit', 'pages', 'status'];
  sections.forEach((s) => {
    const el = document.getElementById('section-' + s);
    if (el) el.style.display = (s === name) ? 'block' : 'none';
  });
  const titles = { edit: t('side_edit_title'), pages: t('menu_pages'), status: t('menu_status') };
  if (els.sideTitle) els.sideTitle.textContent = titles[name] || t('side_edit_title');
  document.querySelectorAll('.menu-item[data-section]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.section === name);
  });
}

function closeMenu() {
  if (els.menuDropdown) {
    els.menuDropdown.classList.remove('open');
    els.menuDropdown.setAttribute('aria-hidden', 'true');
  }
  if (els.menuBtn) els.menuBtn.setAttribute('aria-expanded', 'false');
}

function toggleMenu() {
  if (!els.menuDropdown) return;
  const open = els.menuDropdown.classList.toggle('open');
  els.menuDropdown.setAttribute('aria-hidden', open ? 'false' : 'true');
  if (els.menuBtn) els.menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function applyLanguage(lang) {
  state.lang = I18N[lang] ? lang : 'uz';
  try { localStorage.setItem('doculab-lang', state.lang); } catch {}
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && t(key)) el.textContent = t(key);
  });
  if (els.findInput) els.findInput.placeholder = t('ph_find');
  if (els.replaceInput) els.replaceInput.placeholder = t('ph_replace');
  if (els.langLabel) els.langLabel.textContent = state.lang.toUpperCase();
  document.querySelectorAll('.lang-option[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
  // refresh dynamic UI
  setFileMeta();
  updateMatchInfo();
  setSideSection(getActiveSection());
  if (state.pdfLibDoc) syncPageList();
  else {
    // keep the "no pages" placeholder translated
    if (els.pageList) els.pageList.innerHTML = '<div class="log-item muted">' + t('pages_empty') + '</div>';
  }
}

function closeLangMenu() {
  if (els.langMenu) els.langMenu.classList.remove('open');
  if (els.langBtn) els.langBtn.setAttribute('aria-expanded', 'false');
}

function toggleLangMenu() {
  if (!els.langMenu) return;
  const open = els.langMenu.classList.toggle('open');
  if (els.langBtn) els.langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function initLang() {
  let saved = 'uz';
  try { saved = localStorage.getItem('doculab-lang') || 'uz'; } catch {}
  applyLanguage(saved);
}


function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function mergePdfs(files) {
  const list = Array.from(files || []).filter(f => /.pdf$/i.test(f.name));
  if (list.length < 2) { log(t('merge_need'), 'error'); return; }
  const merged = await PDFLib.PDFDocument.create();
  for (const f of list) {
    const bytes = await f.arrayBuffer();
    const src = await PDFLib.PDFDocument.load(bytes);
    const pages = await merged.copyPages(src, src.getPageIndices());
    pages.forEach(p => merged.addPage(p));
  }
  const out = await merged.save();
  downloadBlob(new Blob([out], {type:'application/pdf'}), 'merged.pdf');
  log(t('merge_done') + 'merged.pdf', 'success');
}

function parseRanges(input, max) {
  const parts = (input || '').split(',').map(p => p.trim()).filter(Boolean);
  const pages = [];
  for (const part of parts) {
    if (/^\d+$/.test(part)) { const n = Number(part); if (n<1||n>max) return null; pages.push(n); }
    else if (/^(\d+)\s*-\s*(\d+)$/.test(part)) {
      const m = part.match(/^(\d+)\s*-\s*(\d+)$/);
      let a=Number(m[1]), b=Number(m[2]); if(a<1||b<1||a>max||b>max||a>b) return null;
      for(let i=a;i<=b;i++) pages.push(i);
    } else return null;
  }
  return pages.length ? pages : null;
}

async function splitPdf(rangeStr) {
  if (!state.pdfLibDoc) { log(t('split_need'), 'error'); return; }
  const pages = parseRanges(rangeStr, state.totalPages);
  if (!pages) { log(t('split_bad'), 'error'); return; }
  const outDoc = await PDFLib.PDFDocument.create();
  const copied = await outDoc.copyPages(state.pdfLibDoc, pages.map(p=>p-1));
  copied.forEach(p=>outDoc.addPage(p));
  const out = await outDoc.save();
  const name = (state.fileName || 'document.pdf').replace(/\.pdf$/i,'') + '-split.pdf';
  downloadBlob(new Blob([out], {type:'application/pdf'}), name);
  log(t('split_done') + name, 'success');
}

async function compressPdf() {
  if (!state.pdfLibDoc) { log(t('compress_need'), 'error'); return; }
  const before = state.pdfBytes ? state.pdfBytes.length : 0;
  const out = await state.pdfLibDoc.save({ useObjectStreams: true });
  const after = out.length;
  const name = (state.fileName || 'document.pdf').replace(/\.pdf$/i,'') + '-compressed.pdf';
  downloadBlob(new Blob([out], {type:'application/pdf'}), name);
  const pct = before ? Math.max(0, Math.round((1 - after/before)*100)) : 0;
  log(t('compress_done') + name + ' (' + t('compress_result') + fmtBytes(before) + ' → ' + fmtBytes(after) + (pct? ', -'+pct+'%':'') + ')', 'success');
}

function fmtBytes(n){ if(!n) return '0 B'; const u=['B','KB','MB','GB']; let i=0; let v=n; while(v>=1024&&i<u.length-1){v/=1024;i++;} return (i===0? v : v.toFixed(1)) + ' ' + u[i]; }

function openTool(tool) {
  state.tool = tool;
  document.querySelectorAll('.tool-chip[data-tool]').forEach(b=>b.classList.toggle('active', b.dataset.tool===tool));

  if (tool === 'edit') {
    document.getElementById('editor').scrollIntoView({behavior:'smooth', block:'start'});
    return;
  }
  if (tool === 'pdf2word') {
    // trigger existing action
    document.getElementById('editor').scrollIntoView({behavior:'smooth', block:'start'});
    convertToWord();
    // keep edit active
    state.tool = 'edit';
    document.querySelectorAll('.tool-chip[data-tool]').forEach(b=>b.classList.toggle('active', b.dataset.tool==='edit'));
    return;
  }
  if (tool === 'merge') {
    openToolModal(t('merge_title'), t('merge_desc'),
      '<label class="btn-secondary file-btn tool-file-label"><input type="file" id="mergeInput" accept=".pdf" multiple hidden /><span>'+t('merge_pick')+'</span></label><div class="merge-file-list" id="mergeList"></div>',
      '<button class="btn-primary" id="mergeGoBtn" type="button">'+t('merge_btn')+'</button>');
    const inp = document.getElementById('mergeInput');
    const list = document.getElementById('mergeList');
    let files = [];
    inp.onchange = (e)=>{ files = Array.from(e.target.files||[]); list.innerHTML = files.map(f=>'<div class="merge-file-item">'+f.name+'</div>').join('') || ''; };
    document.getElementById('mergeGoBtn').onclick = async ()=>{ try{ await mergePdfs(files); closeToolModal(); } catch(err){ console.error(err); log('Merge: '+err.message,'error'); } };
    return;
  }
  if (tool === 'split') {
    openToolModal(t('split_title'), t('split_desc'),
      '<div class="tool-inline-row"><input id="splitRange" class="text-input" type="text" placeholder="1-3" /></div>',
      '<button class="btn-primary" id="splitGoBtn" type="button">'+t('split_btn')+'</button>');
    document.getElementById('splitGoBtn').onclick = async ()=>{ try{ await splitPdf(document.getElementById('splitRange').value); closeToolModal(); } catch(err){ console.error(err); log('Split: '+err.message,'error'); } };
    return;
  }
  if (tool === 'compress') {
    openToolModal(t('compress_title'), t('compress_desc'), '', '<button class="btn-primary" id="compressGoBtn" type="button">'+t('compress_btn')+'</button>');
    document.getElementById('compressGoBtn').onclick = async ()=>{ try{ await compressPdf(); closeToolModal(); } catch(err){ console.error(err); log('Compress: '+err.message,'error'); } };
    return;
  }
  // PRO / coming soon
  openToolModal(t('tool_soon'), t('tool_soon_desc'), '', '<button class="btn-primary" id="toolPremiumBtn" type="button">'+t('premium_buy')+'</button>');
  const pb = document.getElementById('toolPremiumBtn');
  if (pb) pb.onclick = ()=>{ closeToolModal(); showPremiumModal(); };
}
function wire() {
  els.pdfFile.addEventListener('change', (e) => handleFile(e.target.files && e.target.files[0]));
  els.addPageBtn.addEventListener('click', addBlankPage);
  els.addPageBtn2.addEventListener('click', addBlankPage);
  els.deletePageBtn.addEventListener('click', deleteCurrentPage);
  els.downloadBtn.addEventListener('click', downloadPdf);
  if (els.toWordBtn) els.toWordBtn.addEventListener('click', convertToWord);
  if (els.undoBtn) els.undoBtn.addEventListener('click', undo);
  if (els.themeToggle) els.themeToggle.addEventListener('click', toggleTheme);

  if (els.menuBtn) els.menuBtn.addEventListener('click', (e) => { e.stopPropagation(); closeLangMenu(); toggleMenu(); });
  document.querySelectorAll('.menu-item[data-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSideSection(btn.dataset.section);
      closeMenu();
    });
  });
  document.addEventListener('click', (e) => {
    if (els.menuDropdown && els.menuBtn && !els.menuDropdown.contains(e.target) && !els.menuBtn.contains(e.target)) closeMenu();
    if (els.langMenu && els.langBtn && !els.langMenu.contains(e.target) && !els.langBtn.contains(e.target)) closeLangMenu();
  });

  if (els.langBtn) els.langBtn.addEventListener('click', (e) => { e.stopPropagation(); closeMenu(); toggleLangMenu(); });
  document.querySelectorAll('.lang-option[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
      closeLangMenu();
    });
  });

  els.prevPageBtn.addEventListener('click', () => goToPage(state.currentPage - 1));
  els.nextPageBtn.addEventListener('click', () => goToPage(state.currentPage + 1));

  els.findBtn.addEventListener('click', findMatches);
  els.nextMatchBtn.addEventListener('click', nextMatch);
  els.prevMatchBtn.addEventListener('click', prevMatch);
  els.replaceBtn.addEventListener('click', replaceCurrent);
  els.replaceAllBtn.addEventListener('click', replaceAll);

  els.findInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); findMatches(); }
  });
  els.replaceInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); replaceCurrent(); }
  });

  document.querySelectorAll('.tool-chip[data-tool]').forEach((btn) => {
    btn.addEventListener('click', () => openTool(btn.dataset.tool));
  });

  const pClose = document.getElementById('premiumClose');
  const pBack = document.getElementById('premiumBackdrop');
  const pBuy = document.getElementById('premiumBuyBtn');
  if (pClose) pClose.addEventListener('click', closePremiumModal);
  if (pBack) pBack.addEventListener('click', closePremiumModal);
  if (pBuy) pBuy.addEventListener('click', () => { /* demo */ closePremiumModal(); log(t('premium_note'), 'success'); });

  const tClose = document.getElementById('toolClose');
  const tBack = document.getElementById('toolBackdrop');
  if (tClose) tClose.addEventListener('click', closeToolModal);
  if (tBack) tBack.addEventListener('click', closeToolModal);

  // drag and drop onto viewer
  const shell = els.viewerShell;
  shell.addEventListener('dragover', (e) => { e.preventDefault(); shell.style.borderColor = '#E15B4F'; });
  shell.addEventListener('dragleave', () => { shell.style.borderColor = ''; });
  shell.addEventListener('drop', (e) => {
    e.preventDefault();
    shell.style.borderColor = '';
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    handleFile(file);
  });
}

initTheme();
initLang();
setSideSection('edit');
wire();
