/* global pdfjsLib, PDFLib */
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const I18N = {
  uz: {
    nav_edit: "PDF tahrirlash",
    page_title: "DocuLab — PDF tahrirlash",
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
    msg_page_one: " sahifa",
    msg_pages: " sahifa",
    download_suffix: "-tahrirlangan.pdf",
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
    action_delete_page: "sahifa o'chirish",
    btn_working: "Bajarilmoqda...",
    tool_use_current: "Joriy PDF: ",
    tool_pick_pdf: "PDF fayl tanlash",
    tool_or_pick_pdf: "Yoki boshqa PDF tanlang:",
    pdf2word_title: "PDF → Word",
    pdf2word_desc: "PDF hujjatni tahrirlanadigan Word (.docx) fayliga aylantiring.",
    pdf2word_btn: "Word ga aylantirish",
    word2pdf_title: "Word → PDF",
    word2pdf_desc: "Word (.docx) faylini tanlang va PDF hujjatga aylantiring.",
    word2pdf_pick: "DOCX fayl tanlash",
    word2pdf_btn: "PDF ga aylantirish",
    word2pdf_need: "Avval .docx fayl tanlang.",
    word2pdf_working: "Word (DOCX) PDF ga aylantirilmoqda...",
    word2pdf_done: "Word → PDF tayyor: ",
    word2pdf_error: "Word → PDF xatolik: ",
    pdf2ppt_title: "PDF → PowerPoint",
    pdf2ppt_desc: "PDF sahifalarini PowerPoint (.pptx) slaydlariga aylantiring.",
    pdf2ppt_btn: "PowerPoint ga aylantirish",
    pdf2ppt_need: "Avval PDF yuklang yoki fayl tanlang.",
    pdf2ppt_working: "PDF PowerPoint (PPTX) ga aylantirilmoqda...",
    pdf2ppt_done: "PDF → PowerPoint tayyor: ",
    pdf2ppt_error: "PDF → PowerPoint xatolik: ",
    pdf2excel_title: "PDF → Excel",
    pdf2excel_desc: "PDF matn va jadvallarini Excel (.xlsx) jadvaliga aylantiring.",
    pdf2excel_btn: "Excel ga aylantirish",
    pdf2excel_need: "Avval PDF yuklang yoki fayl tanlang.",
    pdf2excel_working: "PDF Excel (XLSX) ga aylantirilmoqda...",
    pdf2excel_done: "PDF → Excel tayyor: ",
    pdf2excel_error: "PDF → Excel xatolik: ",
    ppt2pdf_title: "PowerPoint → PDF",
    ppt2pdf_desc: "PowerPoint (.pptx) taqdimotini tanlang va PDF ga aylantiring.",
    ppt2pdf_pick: "PPTX fayl tanlash",
    ppt2pdf_btn: "PDF ga aylantirish",
    ppt2pdf_need: "Avval .pptx fayl tanlang.",
    ppt2pdf_working: "PowerPoint (PPTX) PDF ga aylantirilmoqda...",
    ppt2pdf_done: "PowerPoint → PDF tayyor: ",
    ppt2pdf_error: "PowerPoint → PDF xatolik: ",
    msg_jszip_missing: "JSZip kutubxonasi yuklanmadi. Internetni tekshiring.",
    msg_pptx_missing: "PowerPoint kutubxonasi yuklanmadi. Internetni tekshiring.",
    msg_xlsx_missing: "Excel kutubxonasi yuklanmadi, CSV formatida saqlandi."
  },
  ru: {
    nav_edit: "Редактировать PDF",
    page_title: "DocuLab — Редактор PDF",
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
    msg_page_one: " стр.",
    msg_pages: " стр.",
    download_suffix: "-edited.pdf",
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
    tool_soon_desc: "Этот инструмент пока готовится. Сейчас работают редактирование PDF, объединение, разделение, сжатие и PDF → Word.",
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
    action_delete_page: "удаление страницы",
    btn_working: "Обработка...",
    tool_use_current: "Текущий PDF: ",
    tool_pick_pdf: "Выбрать PDF файл",
    tool_or_pick_pdf: "Или выберите другой PDF:",
    pdf2word_title: "PDF → Word",
    pdf2word_desc: "Конвертируйте PDF-документ в редактируемый файл Word (.docx).",
    pdf2word_btn: "Конвертировать в Word",
    word2pdf_title: "Word → PDF",
    word2pdf_desc: "Выберите файл Word (.docx) и конвертируйте в PDF.",
    word2pdf_pick: "Выбрать DOCX файл",
    word2pdf_btn: "Конвертировать в PDF",
    word2pdf_need: "Сначала выберите файл .docx.",
    word2pdf_working: "Конвертация Word (DOCX) в PDF...",
    word2pdf_done: "Word → PDF готов: ",
    word2pdf_error: "Ошибка Word → PDF: ",
    pdf2ppt_title: "PDF → PowerPoint",
    pdf2ppt_desc: "Конвертируйте страницы PDF в слайды PowerPoint (.pptx).",
    pdf2ppt_btn: "Конвертировать в PowerPoint",
    pdf2ppt_need: "Сначала загрузите или выберите PDF.",
    pdf2ppt_working: "Конвертация PDF в PowerPoint (PPTX)...",
    pdf2ppt_done: "PDF → PowerPoint готов: ",
    pdf2ppt_error: "Ошибка PDF → PowerPoint: ",
    pdf2excel_title: "PDF → Excel",
    pdf2excel_desc: "Извлеките текст и таблицы из PDF в книгу Excel (.xlsx).",
    pdf2excel_btn: "Конвертировать в Excel",
    pdf2excel_need: "Сначала загрузите или выберите PDF.",
    pdf2excel_working: "Конвертация PDF в Excel (XLSX)...",
    pdf2excel_done: "PDF → Excel готов: ",
    pdf2excel_error: "Ошибка PDF → Excel: ",
    ppt2pdf_title: "PowerPoint → PDF",
    ppt2pdf_desc: "Выберите презентацию PowerPoint (.pptx) и конвертируйте в PDF.",
    ppt2pdf_pick: "Выбрать PPTX файл",
    ppt2pdf_btn: "Конвертировать в PDF",
    ppt2pdf_need: "Сначала выберите файл .pptx.",
    ppt2pdf_working: "Конвертация PowerPoint (PPTX) в PDF...",
    ppt2pdf_done: "PowerPoint → PDF готов: ",
    ppt2pdf_error: "Ошибка PowerPoint → PDF: ",
    msg_jszip_missing: "Библиотека JSZip не загружена. Проверьте интернет.",
    msg_pptx_missing: "Библиотека PowerPoint не загружена. Проверьте интернет.",
    msg_xlsx_missing: "Библиотека Excel не загружена, сохранено в CSV."
  },
  en: {
    nav_edit: "Edit PDF",
    page_title: "DocuLab — Edit PDF",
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
    msg_page_one: " page",
    msg_pages: " pages",
    download_suffix: "-edited.pdf",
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
    action_delete_page: "delete page",
    btn_working: "Processing...",
    tool_use_current: "Current PDF: ",
    tool_pick_pdf: "Select PDF file",
    tool_or_pick_pdf: "Or select another PDF:",
    pdf2word_title: "PDF → Word",
    pdf2word_desc: "Convert your PDF document into an editable Word (.docx) file.",
    pdf2word_btn: "Convert to Word",
    word2pdf_title: "Word → PDF",
    word2pdf_desc: "Select a Word (.docx) file and convert it to PDF.",
    word2pdf_pick: "Select DOCX file",
    word2pdf_btn: "Convert to PDF",
    word2pdf_need: "Please select a .docx file first.",
    word2pdf_working: "Converting Word (DOCX) to PDF...",
    word2pdf_done: "Word → PDF ready: ",
    word2pdf_error: "Word → PDF error: ",
    pdf2ppt_title: "PDF → PowerPoint",
    pdf2ppt_desc: "Convert PDF pages into PowerPoint (.pptx) slides.",
    pdf2ppt_btn: "Convert to PowerPoint",
    pdf2ppt_need: "Please upload or select a PDF first.",
    pdf2ppt_working: "Converting PDF to PowerPoint (PPTX)...",
    pdf2ppt_done: "PDF → PowerPoint ready: ",
    pdf2ppt_error: "PDF → PowerPoint error: ",
    pdf2excel_title: "PDF → Excel",
    pdf2excel_desc: "Extract PDF text and tables into an Excel (.xlsx) workbook.",
    pdf2excel_btn: "Convert to Excel",
    pdf2excel_need: "Please upload or select a PDF first.",
    pdf2excel_working: "Converting PDF to Excel (XLSX)...",
    pdf2excel_done: "PDF → Excel ready: ",
    pdf2excel_error: "PDF → Excel error: ",
    ppt2pdf_title: "PowerPoint → PDF",
    ppt2pdf_desc: "Select a PowerPoint (.pptx) presentation and convert it to PDF.",
    ppt2pdf_pick: "Select PPTX file",
    ppt2pdf_btn: "Convert to PDF",
    ppt2pdf_need: "Please select a .pptx file first.",
    ppt2pdf_working: "Converting PowerPoint (PPTX) to PDF...",
    ppt2pdf_done: "PowerPoint → PDF ready: ",
    ppt2pdf_error: "PowerPoint → PDF error: ",
    msg_jszip_missing: "JSZip library not loaded. Check your internet connection.",
    msg_pptx_missing: "PowerPoint library not loaded. Check your internet connection.",
    msg_xlsx_missing: "Excel library not loaded, saved as CSV."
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
  lastQuery: '',
  coveredMatches: [],
  fileName: 'document.pdf',
  rendering: false,
  history: [],
  lang: 'uz',
  tool: 'edit',
  unicodeFontCache: {},
  freeEditsUsed: 0,
  freeEditLimit: 3,
  premium: false
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key;
}

function setActiveToolChip(toolName) {
  state.tool = toolName || 'edit';
  document.querySelectorAll('.tool-chip[data-tool]').forEach((b) => {
    b.classList.toggle('active', b.dataset.tool === state.tool);
  });
}

function showPremiumModal() {
  const m = document.getElementById('premiumModal');
  if (m) {
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
  }
}
function closePremiumModal() {
  const m = document.getElementById('premiumModal');
  if (m) {
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
  }
}
function openToolModal(title, text, bodyHtml, actionsHtml) {
  document.getElementById('toolModalTitle').textContent = title;
  document.getElementById('toolModalText').textContent = text || '';
  document.getElementById('toolModalBody').innerHTML = bodyHtml || '';
  document.getElementById('toolModalActions').innerHTML = actionsHtml || '';
  const m = document.getElementById('toolModal');
  if (m) {
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
  }
}
function closeToolModal() {
  const m = document.getElementById('toolModal');
  if (m) {
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
  }
  setActiveToolChip('edit');
}
function canUseProAction() { return true; }
function countProAction() {}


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
  zoomOutBtn: document.getElementById('zoomOutBtn'),
  zoomInBtn: document.getElementById('zoomInBtn'),
  zoomIndicator: document.getElementById('zoomIndicator'),
  toastStack: document.getElementById('toastStack'),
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

function showToast(message, type) {
  if (!els.toastStack || !message) return;
  const toast = document.createElement('div');
  toast.className = 'toast ' + (type || '');
  toast.textContent = message;
  els.toastStack.appendChild(toast);
  while (els.toastStack.children.length > 4) {
    els.toastStack.firstElementChild.remove();
  }
  const ttl = type === 'error' ? 5000 : 3600;
  setTimeout(() => {
    toast.remove();
  }, ttl);
}

function log(message, type) {
  const item = document.createElement('div');
  item.className = 'log-item ' + (type || '');
  const time = document.createElement('span');
  time.className = 'log-time';
  time.textContent = new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  item.appendChild(time);
  item.appendChild(document.createTextNode(message));
  els.statusLog.prepend(item);
  if (type === 'error' || type === 'success') {
    showToast(message, type);
  }
}

function formatPagesCount(count) {
  return count + (count === 1 ? t('msg_page_one') : t('msg_pages'));
}

function setFileMeta() {
  if (!state.pdfLibDoc) {
    els.fileMeta.textContent = t('file_none');
    return;
  }
  els.fileMeta.textContent = state.fileName + ' — ' + formatPagesCount(state.totalPages);
}

function pushHistory(label) {
  if (!state.pdfBytes) return;
  state.history.push({
    bytes: new Uint8Array(state.pdfBytes),
    currentPage: state.currentPage,
    fileName: state.fileName,
    coveredMatches: state.coveredMatches.map(c => ({ ...c })),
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
  state.coveredMatches = prev.coveredMatches ? prev.coveredMatches.map(c => ({ ...c })) : [];
  state.pdfLibDoc = await PDFLib.PDFDocument.load(state.pdfBytes);
  state.totalPages = state.pdfLibDoc.getPageCount();
  state.currentPage = Math.min(prev.currentPage || 1, state.totalPages || 1);
  state.matches = [];
  state.activeMatch = -1;
  state.coveredMatches = [];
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
  state.coveredMatches = [];
  state.pageText.clear();
  state.history = [];
  await reloadPdfJs();
  setFileMeta();
  updatePageIndicator();
  syncPageList();
  await renderCurrentPage();
  log(t('msg_loaded') + state.fileName + ' (' + formatPagesCount(state.totalPages) + ')', 'success');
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

let _measureCtx = null;

function detectFontFamilyStyle(fontName) {
  const fn = fontName || '';
  return {
    isBold: /bold|black|heavy|demi/i.test(fn),
    isSerif: /times|serif|georgia|garamond|cambria/i.test(fn),
    isMono: /courier|mono|consolas/i.test(fn)
  };
}

function measureTextRatio(fullStr, startIdx, endIdx, fontName) {
  if (!fullStr) return { startRatio: 0, widthRatio: 1 };
  if (!_measureCtx) {
    const c = document.createElement('canvas');
    _measureCtx = c.getContext('2d');
  }
  const style = detectFontFamilyStyle(fontName);
  const family = style.isMono ? 'monospace' : (style.isSerif ? 'serif' : 'sans-serif');
  _measureCtx.font = (style.isBold ? 'bold ' : '') + '100px ' + family;
  const totalW = _measureCtx.measureText(fullStr).width;
  if (!totalW) {
    const len = fullStr.length || 1;
    return { startRatio: startIdx / len, widthRatio: (endIdx - startIdx) / len };
  }
  const beforeW = startIdx > 0 ? _measureCtx.measureText(fullStr.slice(0, startIdx)).width : 0;
  const segW = _measureCtx.measureText(fullStr.slice(startIdx, endIdx)).width;
  return {
    startRatio: beforeW / totalW,
    widthRatio: segW / totalW
  };
}

function rectsForMatch(pageInfo, matchStart, matchEnd) {
  // find segments overlapping [matchStart, matchEnd) in the joined string
  const rects = [];
  let cursor = 0;
  for (let i = 0; i < pageInfo.items.length; i++) {
    const item = pageInfo.items[i];
    const segStart = cursor;
    const segEnd = cursor + item.str.length;
    const overlapStart = Math.max(segStart, matchStart);
    const overlapEnd = Math.min(segEnd, matchEnd);
    if (overlapEnd > overlapStart) {
      const localStart = overlapStart - segStart;
      const localEnd = overlapEnd - segStart;
      const ratio = measureTextRatio(item.str, localStart, localEnd, item.fontName);
      const rectX = item.x + ratio.startRatio * item.width;
      const rectW = Math.max(ratio.widthRatio * item.width, item.fontSize * 0.35);

      // Find horizontal clearance before the next non-space text on the same baseline
      let availableWidth = Infinity;
      const tail = item.str.slice(localEnd);
      const tailNonSpace = tail.search(/\S/);
      if (tailNonSpace !== -1) {
        const nextCharIdx = localEnd + tailNonSpace;
        const nextRatio = measureTextRatio(item.str, 0, nextCharIdx, item.fontName);
        const nextX = item.x + nextRatio.widthRatio * item.width;
        availableWidth = Math.max(rectW, nextX - rectX - Math.max(1.5, item.fontSize * 0.12));
      } else {
        for (let j = i + 1; j < pageInfo.items.length; j++) {
          const nextItem = pageInfo.items[j];
          if (Math.abs(nextItem.y - item.y) > Math.max(4, item.fontSize * 0.45)) break;
          if (nextItem.str.trim().length === 0) continue;
          if (nextItem.x > rectX) {
            availableWidth = Math.max(rectW, nextItem.x - rectX - Math.max(1.5, item.fontSize * 0.12));
          }
          break;
        }
      }

      rects.push({
        x: rectX,
        y: item.y,
        width: rectW,
        height: item.height,
        fontSize: item.fontSize,
        fontName: item.fontName || '',
        availableWidth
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
      last.availableWidth = r.availableWidth === Infinity ? Infinity : Math.max(last.width, (r.x + r.availableWidth) - minX);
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
  state.lastQuery = q;
  if (!q || !state.pdfJsDoc) return;
  const qLower = q.toLowerCase();
  const remainingCovered = state.coveredMatches.map(c => ({ ...c }));

  for (let pageNum = 1; pageNum <= state.totalPages; pageNum++) {
    const info = await ensurePageText(pageNum);
    const hay = info.joined.toLowerCase();
    let pos = 0;
    while (pos < hay.length) {
      const found = hay.indexOf(qLower, pos);
      if (found === -1) break;
      const rects = rectsForMatch(info, found, found + q.length);
      const r0 = rects[0];
      const covIdx = r0 ? remainingCovered.findIndex(c =>
        c.pageNum === pageNum &&
        Math.abs(r0.y - c.y) < 4 &&
        r0.x < c.x + c.width + 2 &&
        r0.x + r0.width > c.x - 2 &&
        c.oldTextLower.includes(qLower)
      ) : -1;
      if (covIdx !== -1) {
        remainingCovered.splice(covIdx, 1);
      } else {
        state.matches.push({
          pageNum,
          start: found,
          end: found + q.length,
          text: info.joined.slice(found, found + q.length),
          rects
        });
      }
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
  const vp = state._viewport;
  if (!vp) return;
  // draw matches for current page using percentage coords so responsive CSS scaling keeps alignment
  state.matches.forEach((m, idx) => {
    if (m.pageNum !== state.currentPage) return;
    m.rects.forEach((r) => {
      const el = document.createElement('div');
      el.className = 'match-highlight' + (idx === state.activeMatch ? ' active' : '');
      const bottomY = r.y - r.fontSize * 0.22;
      const topY = r.y + r.fontSize * 0.88;
      const [x1, y1] = vp.convertToViewportPoint(r.x, bottomY);
      const [x2, y2] = vp.convertToViewportPoint(r.x + r.width, topY);
      const left = Math.min(x1, x2);
      const top = Math.min(y1, y2);
      const width = Math.abs(x2 - x1);
      const height = Math.abs(y2 - y1);
      el.style.left = ((left / vp.width) * 100) + '%';
      el.style.top = ((top / vp.height) * 100) + '%';
      el.style.width = ((width / vp.width) * 100) + '%';
      el.style.height = ((height / vp.height) * 100) + '%';
      els.markupLayer.appendChild(el);
    });
  });
}

function updateZoomIndicator() {
  if (els.zoomIndicator) {
    els.zoomIndicator.textContent = Math.round(state.scale * 100) + '%';
  }
}

async function setZoom(nextScale) {
  const clamped = Math.max(0.6, Math.min(2.4, Math.round(nextScale * 10) / 10));
  if (clamped === state.scale) return;
  state.scale = clamped;
  updateZoomIndicator();
  if (state.pdfJsDoc) {
    await renderCurrentPage();
  }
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
    canvas.style.height = '';
    els.textLayer.style.width = '';
    els.textLayer.style.height = '';
    els.markupLayer.style.width = '';
    els.markupLayer.style.height = '';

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
  if (state.matches.length === 0) {
    updateMatchInfo();
    clearMarkup();
    log(t('msg_not_found') + '"' + q + '"', 'error');
    return;
  }
  state.activeMatch = 0;
  updateMatchInfo();
  const m = state.matches[0];
  await goToPage(m.pageNum);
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
  updateMatchInfo();
  scrollActiveMatchIntoView();
  focusReplaceInput();
}

async function getUnicodeFontBytes(isBold) {
  const key = isBold ? 'bold' : 'regular';
  if (state.unicodeFontCache[key]) return state.unicodeFontCache[key];
  const fileName = isBold ? 'NotoSans-Bold.ttf' : 'NotoSans-Regular.ttf';
  const urls = [
    'https://cdn.jsdelivr.net/gh/googlefonts/noto-fonts@main/hinted/ttf/NotoSans/' + fileName,
    'https://raw.githubusercontent.com/googlefonts/noto-fonts/main/hinted/ttf/NotoSans/' + fileName
  ];
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const buf = new Uint8Array(await res.arrayBuffer());
        state.unicodeFontCache[key] = buf;
        return buf;
      }
    } catch {}
  }
  return null;
}

function renderTextToPngBytes(text, fontSize, fontName, maxWidthPt) {
  const dpr = 4;
  const style = detectFontFamilyStyle(fontName);
  const family = style.isMono
    ? '"Courier New", monospace'
    : (style.isSerif ? '"Times New Roman", Georgia, serif' : '"DM Sans", "Segoe UI", Arial, sans-serif');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  let drawSize = fontSize;
  const setFont = (sz) => {
    ctx.font = (style.isBold ? '700 ' : '400 ') + (sz * dpr) + 'px ' + family;
  };
  setFont(drawSize);
  let measuredPt = ctx.measureText(text).width / dpr;
  if (Number.isFinite(maxWidthPt) && maxWidthPt > 0 && measuredPt > maxWidthPt) {
    drawSize = Math.max(6, drawSize * (maxWidthPt / measuredPt));
    setFont(drawSize);
    measuredPt = ctx.measureText(text).width / dpr;
  }

  const padPt = 1;
  const ascPt = drawSize * 0.95;
  const descPt = drawSize * 0.28;
  const widthPt = Math.max(2, measuredPt + padPt * 2);
  const heightPt = ascPt + descPt;

  canvas.width = Math.ceil(widthPt * dpr);
  canvas.height = Math.ceil(heightPt * dpr);
  setFont(drawSize);
  ctx.fillStyle = '#000000';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, padPt * dpr, ascPt * dpr);

  const dataUrl = canvas.toDataURL('image/png');
  const bin = atob(dataUrl.split(',')[1]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { bytes, widthPt, heightPt, descPt, padPt };
}

function pickStandardFontName(fontName) {
  const style = detectFontFamilyStyle(fontName);
  if (style.isMono) return style.isBold ? PDFLib.StandardFonts.CourierBold : PDFLib.StandardFonts.Courier;
  if (style.isSerif) return style.isBold ? PDFLib.StandardFonts.TimesRomanBold : PDFLib.StandardFonts.TimesRoman;
  return style.isBold ? PDFLib.StandardFonts.HelveticaBold : PDFLib.StandardFonts.Helvetica;
}

async function applyReplacementToMatch(matchIndex) {
  const replacement = els.replaceInput.value;
  const m = state.matches[matchIndex];
  if (!m) throw new Error('Match not found.');
  if (replacement === undefined) throw new Error('Invalid replacement.');

  const pdfDoc = state.pdfLibDoc;
  const pages = pdfDoc.getPages();
  const page = pages[m.pageNum - 1];
  if (!page) throw new Error('Page not found.');

  // Cover all matched rectangles cleanly
  for (const r of m.rects) {
    const padX = 1.2;
    const rectX = r.x - padX;
    const rectY = r.y - (r.fontSize * 0.25);
    const rectW = r.width + padX * 2;
    const rectH = r.fontSize * 1.18;

    page.drawRectangle({
      x: rectX,
      y: rectY,
      width: rectW,
      height: rectH,
      color: PDFLib.rgb(1, 1, 1),
      borderColor: undefined
    });
  }

  const first = m.rects[0];
  if (!first || replacement.length === 0) return true;

  const baseSize = Math.max(6, Math.min(first.fontSize, 72));
  const maxWidth = m.rects.length === 1 ? first.availableWidth : first.width;

  const stdFont = await pdfDoc.embedFont(pickStandardFontName(first.fontName));
  let canUseStd = true;
  try {
    stdFont.encodeText(replacement);
  } catch {
    canUseStd = false;
  }

  let usedFont = canUseStd ? stdFont : null;
  if (!usedFont && window.fontkit) {
    try {
      const style = detectFontFamilyStyle(first.fontName);
      const fontBytes = await getUnicodeFontBytes(style.isBold);
      if (fontBytes) {
        pdfDoc.registerFontkit(window.fontkit);
        const uniFont = await pdfDoc.embedFont(fontBytes, { subset: true });
        uniFont.encodeText(replacement);
        usedFont = uniFont;
      }
    } catch {
      usedFont = null;
    }
  }

  if (usedFont) {
    let drawSize = baseSize;
    if (Number.isFinite(maxWidth) && maxWidth > 0) {
      const w = usedFont.widthOfTextAtSize(replacement, drawSize);
      if (w > maxWidth) {
        drawSize = Math.max(6, drawSize * (maxWidth / w));
      }
    }
    page.drawText(replacement, {
      x: first.x,
      y: first.y,
      size: drawSize,
      font: usedFont,
      color: PDFLib.rgb(0, 0, 0)
    });
  } else {
    // High-DPI transparent PNG fallback guarantees full Unicode (Uzbek Oʻ, Cyrillic, etc.)
    const png = renderTextToPngBytes(replacement, baseSize, first.fontName, maxWidth);
    const img = await pdfDoc.embedPng(png.bytes);
    page.drawImage(img, {
      x: first.x - png.padPt,
      y: first.y - png.descPt,
      width: png.widthPt,
      height: png.heightPt
    });
  }

  if (first) {
    state.coveredMatches.push({
      pageNum: m.pageNum,
      x: first.x,
      y: first.y,
      width: first.width,
      oldTextLower: (m.text || '').toLowerCase()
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
  const q = els.findInput.value;
  if (!q.trim()) { log(t('msg_enter_find'), 'error'); return; }
  if (state.matches.length === 0 || state.lastQuery !== q.trim()) {
    await findMatches();
  }
  if (state.matches.length === 0) return;
  if (!canUseProAction()) return;
  if (state.activeMatch < 0 || state.activeMatch >= state.matches.length) state.activeMatch = 0;
  const prevActive = state.activeMatch;
  const m = state.matches[prevActive];
  if (!m) return;

  const oldText = m.text;
  const newText = els.replaceInput.value;
  if (newText === oldText) { log(t('msg_same_text'), 'error'); return; }

  try {
    pushHistory(t('action_replace'));
    await applyReplacementToMatch(prevActive);
    await commitPdfChanges(t('msg_replaced') + '"' + oldText + '" -> "' + newText + '" (' + t('page_word').toLowerCase() + ' ' + m.pageNum + ')');
    countProAction();

    await buildMatches(q);
    if (state.matches.length > 0) {
      const stillMatches = newText.toLowerCase().includes(q.trim().toLowerCase());
      const nextIdx = stillMatches ? prevActive + 1 : prevActive;
      state.activeMatch = Math.min(Math.max(0, nextIdx), state.matches.length - 1);
      const nm = state.matches[state.activeMatch];
      await goToPage(nm.pageNum);
    } else {
      state.activeMatch = -1;
      await renderCurrentPage();
    }
    updateMatchInfo();
  } catch (err) {
    console.error(err);
    log(t('msg_replace_error') + err.message, 'error');
  }
}

async function replaceAll() {
  if (!state.pdfJsDoc) { log(t('msg_no_file'), 'error'); return; }
  const q = els.findInput.value;
  if (!q.trim()) { log(t('msg_enter_find'), 'error'); return; }
  if (!canUseProAction()) return;
  if (state.matches.length === 0 || state.lastQuery !== q.trim()) { await findMatches(); }
  if (state.matches.length === 0) return;

  const newText = els.replaceInput.value;
  if (newText === q) { log(t('msg_same_text'), 'error'); return; }

  try {
    pushHistory(t('action_replace_all'));
    const byPage = new Map();
    state.matches.forEach((m, idx) => {
      if (!byPage.has(m.pageNum)) byPage.set(m.pageNum, []);
      byPage.get(m.pageNum).push({ ...m, idx });
    });

    let count = 0;
    for (const [, list] of byPage.entries()) {
      list.sort((a, b) => b.start - a.start);
      for (const m of list) {
        await applyReplacementToMatch(m.idx);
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
    state.coveredMatches = state.coveredMatches
      .filter(c => c.pageNum !== state.currentPage)
      .map(c => c.pageNum > state.currentPage ? { ...c, pageNum: c.pageNum - 1 } : c);
    await commitPdfChanges(t('msg_page_deleted') + (idx + 1));
    state.currentPage = Math.min(state.currentPage, state.totalPages);
    await goToPage(state.currentPage);
  } catch (err) {
    console.error(err);
    log(t('msg_delete_page_error') + err.message, 'error');
  }
}

async function extractPageItemsFromPdfJs(pdfJsDoc, pageNum) {
  const page = await pdfJsDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale: 1 });
  const content = await page.getTextContent();
  const items = content.items
    .filter(it => it.str && it.str.length > 0)
    .map((it) => {
      const tx = it.transform;
      const fontSize = Math.hypot(tx[2], tx[3]) || Math.abs(tx[0]) || 10;
      const x = tx[4];
      const y = tx[5];
      const width = it.width || 0;
      return {
        str: it.str,
        x,
        y,
        width: width > 0 ? width : it.str.length * fontSize * 0.5,
        height: fontSize,
        fontSize,
        fontName: it.fontName || ''
      };
    });

  items.sort((a, b) => {
    const dy = b.y - a.y;
    if (Math.abs(dy) > 4) return dy;
    return a.x - b.x;
  });

  return { items, pageHeight: viewport.height, pageWidth: viewport.width };
}

async function resolvePdfSource(pickedFile) {
  if (pickedFile) {
    if (!/\.pdf$/i.test(pickedFile.name)) {
      throw new Error(t('msg_pdf_only'));
    }
    const bytes = new Uint8Array(await pickedFile.arrayBuffer());
    const pdfLibDoc = await PDFLib.PDFDocument.load(bytes);
    const pdfJsDoc = await pdfjsLib.getDocument({ data: new Uint8Array(bytes) }).promise;
    return {
      bytes,
      pdfLibDoc,
      pdfJsDoc,
      fileName: pickedFile.name,
      totalPages: pdfLibDoc.getPageCount()
    };
  }
  if (state.pdfLibDoc && state.pdfJsDoc) {
    return {
      bytes: state.pdfBytes,
      pdfLibDoc: state.pdfLibDoc,
      pdfJsDoc: state.pdfJsDoc,
      fileName: state.fileName,
      totalPages: state.totalPages
    };
  }
  return null;
}

function wrapTextLines(text, maxWidth, measureFn) {
  const result = [];
  const rawParagraphs = String(text || '').split(/\r?\n/);
  for (const para of rawParagraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      result.push('');
      continue;
    }
    let line = '';
    for (const word of words) {
      const candidate = line ? (line + ' ' + word) : word;
      if (measureFn(candidate) <= maxWidth) {
        line = candidate;
      } else {
        if (line) result.push(line);
        if (measureFn(word) <= maxWidth) {
          line = word;
        } else {
          // Break overly long single tokens by character
          let chunk = '';
          for (const ch of word) {
            const nextChunk = chunk + ch;
            if (chunk && measureFn(nextChunk) > maxWidth) {
              result.push(chunk);
              chunk = ch;
            } else {
              chunk = nextChunk;
            }
          }
          line = chunk;
        }
      }
    }
    if (line) result.push(line);
  }
  return result.length ? result : [''];
}

async function embedPdfFontPair(pdfDoc, combinedText) {
  const stdRegular = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
  const stdBold = await pdfDoc.embedFont(PDFLib.StandardFonts.HelveticaBold);
  let canUseStd = true;
  try {
    stdRegular.encodeText(combinedText || ' ');
    stdBold.encodeText(combinedText || ' ');
  } catch {
    canUseStd = false;
  }
  if (canUseStd) {
    return { regular: stdRegular, bold: stdBold, vector: true };
  }
  if (window.fontkit) {
    try {
      const regBytes = await getUnicodeFontBytes(false);
      const boldBytes = await getUnicodeFontBytes(true);
      if (regBytes) {
        pdfDoc.registerFontkit(window.fontkit);
        const uniReg = await pdfDoc.embedFont(regBytes, { subset: true });
        const uniBold = boldBytes ? await pdfDoc.embedFont(boldBytes, { subset: true }) : uniReg;
        uniReg.encodeText(combinedText || ' ');
        uniBold.encodeText(combinedText || ' ');
        return { regular: uniReg, bold: uniBold, vector: true };
      }
    } catch {
      // Fall back below
    }
  }
  return { regular: stdRegular, bold: stdBold, vector: false };
}

function xmlByLocalName(parent, localName) {
  if (!parent) return [];
  const out = [];
  const all = parent.getElementsByTagName('*');
  for (let i = 0; i < all.length; i++) {
    if (all[i].localName === localName) out.push(all[i]);
  }
  return out;
}

function xmlDirectChildren(parent, localName) {
  if (!parent || !parent.children) return [];
  const out = [];
  for (let i = 0; i < parent.children.length; i++) {
    const ch = parent.children[i];
    if (!localName || ch.localName === localName) out.push(ch);
  }
  return out;
}

async function convertToWord(pickedFile) {
  const docxLib = window.docx;
  if (!docxLib) { log(t('msg_docx_missing'), 'error'); return false; }
  let source = null;
  try {
    source = await resolvePdfSource(pickedFile);
  } catch (err) {
    log(err.message, 'error');
    return false;
  }
  if (!source) { log(t('msg_no_file'), 'error'); return false; }
  try {
    log(t('msg_converting'));
    const { Document, Packer, Paragraph, TextRun } = docxLib;
    const children = [];

    for (let pageNum = 1; pageNum <= source.totalPages; pageNum++) {
      const info = pickedFile
        ? await extractPageItemsFromPdfJs(source.pdfJsDoc, pageNum)
        : await ensurePageText(pageNum);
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
    const base = (source.fileName || 'document.pdf').replace(/\.pdf$/i, '');
    const outName = base + '.docx';
    downloadBlob(blob, outName);
    log(t('msg_converted') + outName, 'success');
    return true;
  } catch (err) {
    console.error(err);
    log(t('msg_convert_error') + err.message, 'error');
    return false;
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
    a.download = base + t('download_suffix');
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
  document.title = t('page_title');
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
  const list = Array.from(files || []).filter(f => /\.pdf$/i.test(f.name));
  if (list.length < 2) { log(t('merge_need'), 'error'); return false; }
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
  return true;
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

async function splitPdf(rangeStr, pickedFile) {
  let source = null;
  try { source = await resolvePdfSource(pickedFile); }
  catch (err) { log(err.message, 'error'); return false; }
  if (!source) { log(t('split_need'), 'error'); return false; }
  const pages = parseRanges(rangeStr, source.totalPages);
  if (!pages) { log(t('split_bad'), 'error'); return false; }
  const outDoc = await PDFLib.PDFDocument.create();
  const copied = await outDoc.copyPages(source.pdfLibDoc, pages.map(p=>p-1));
  copied.forEach(p=>outDoc.addPage(p));
  const out = await outDoc.save();
  const name = (source.fileName || 'document.pdf').replace(/\.pdf$/i,'') + '-split.pdf';
  downloadBlob(new Blob([out], {type:'application/pdf'}), name);
  log(t('split_done') + name, 'success');
  return true;
}

async function compressPdf(pickedFile) {
  let source = null;
  try { source = await resolvePdfSource(pickedFile); }
  catch (err) { log(err.message, 'error'); return false; }
  if (!source) { log(t('compress_need'), 'error'); return false; }
  const before = source.bytes ? source.bytes.length : 0;
  const out = await source.pdfLibDoc.save({ useObjectStreams: true });
  const after = out.length;
  const name = (source.fileName || 'document.pdf').replace(/\.pdf$/i,'') + '-compressed.pdf';
  downloadBlob(new Blob([out], {type:'application/pdf'}), name);
  const pct = before ? Math.max(0, Math.round((1 - after/before)*100)) : 0;
  log(t('compress_done') + name + ' (' + t('compress_result') + fmtBytes(before) + ' → ' + fmtBytes(after) + (pct? ', -'+pct+'%':'') + ')', 'success');
  return true;
}

function fmtBytes(n){ if(!n) return '0 B'; const u=['B','KB','MB','GB']; let i=0; let v=n; while(v>=1024&&i<u.length-1){v/=1024;i++;} return (i===0? v : v.toFixed(1)) + ' ' + u[i]; }

function extractDocxParagraphText(pEl) {
  let out = '';
  let hasBold = false;
  const runs = xmlDirectChildren(pEl, 'r');
  const walk = runs.length ? runs : xmlByLocalName(pEl, 'r');
  for (const r of walk) {
    const rPr = xmlDirectChildren(r, 'rPr')[0];
    if (rPr && xmlByLocalName(rPr, 'b').length > 0) hasBold = true;
    for (let i = 0; i < r.children.length; i++) {
      const ch = r.children[i];
      if (ch.localName === 't') out += ch.textContent || '';
      else if (ch.localName === 'tab') out += '    ';
      else if (ch.localName === 'br' || ch.localName === 'cr') out += '\n';
    }
  }
  return { text: out, hasBold };
}

function parseDocxBlocks(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const body = xmlByLocalName(doc, 'body')[0];
  if (!body) return [];
  const blocks = [];

  for (const el of xmlDirectChildren(body)) {
    if (el.localName === 'p') {
      const pPr = xmlDirectChildren(el, 'pPr')[0];
      const pStyle = pPr ? xmlDirectChildren(pPr, 'pStyle')[0] : null;
      const styleVal = (pStyle && (pStyle.getAttribute('w:val') || pStyle.getAttribute('val'))) || '';
      const isList = Boolean(pPr && xmlByLocalName(pPr, 'numPr').length > 0);
      const { text, hasBold } = extractDocxParagraphText(el);
      const clean = text.replace(/\s+\n/g, '\n').trim();
      if (!clean) {
        blocks.push({ kind: 'spacer' });
        continue;
      }
      let level = 0;
      if (/^(title|heading1|heading 1|1)$/i.test(styleVal)) level = 1;
      else if (/^(subtitle|heading2|heading 2|2)$/i.test(styleVal)) level = 2;
      else if (/^(heading[3-6]|heading [3-6])$/i.test(styleVal)) level = 3;
      blocks.push({
        kind: level > 0 ? 'heading' : (isList ? 'list' : 'paragraph'),
        level,
        bold: level > 0 || hasBold,
        text: isList ? ('• ' + clean) : clean
      });
    } else if (el.localName === 'tbl') {
      const rows = [];
      for (const tr of xmlDirectChildren(el, 'tr')) {
        const row = [];
        for (const tc of xmlDirectChildren(tr, 'tc')) {
          const cellParts = [];
          for (const p of xmlDirectChildren(tc, 'p')) {
            const { text } = extractDocxParagraphText(p);
            if (text.trim()) cellParts.push(text.trim());
          }
          row.push(cellParts.join(' '));
        }
        if (row.length) rows.push(row);
      }
      if (rows.length) blocks.push({ kind: 'table', rows });
    }
  }
  return blocks;
}

async function renderDocxBlocksViaCanvas(pdfDoc, blocks) {
  const pageW = 595.28;
  const pageH = 841.89;
  const dpr = 2;
  const marginX = 50;
  const marginY = 54;
  const contentW = pageW - marginX * 2;

  const makePageCanvas = () => {
    const c = document.createElement('canvas');
    c.width = Math.round(pageW * dpr);
    c.height = Math.round(pageH * dpr);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, pageW, pageH);
    return { c, ctx };
  };

  const canvases = [];
  let current = makePageCanvas();
  canvases.push(current);
  let cursorY = marginY;

  const ensureSpace = (neededH) => {
    if (cursorY + neededH > pageH - marginY) {
      current = makePageCanvas();
      canvases.push(current);
      cursorY = marginY;
    }
  };

  for (const b of blocks) {
    if (b.kind === 'spacer') {
      cursorY += 8;
      continue;
    }
    if (b.kind === 'table') {
      const colCount = Math.max(...b.rows.map(r => r.length), 1);
      const colW = contentW / colCount;
      const cellPad = 6;
      const fontSize = 10;
      const lineH = 14;
      for (let rIdx = 0; rIdx < b.rows.length; rIdx++) {
        const row = b.rows[rIdx];
        current.ctx.font = (rIdx === 0 ? '700 ' : '400 ') + fontSize + 'px "DM Sans", "Segoe UI", Arial, sans-serif';
        const cellLines = [];
        let maxLines = 1;
        for (let cIdx = 0; cIdx < colCount; cIdx++) {
          const lines = wrapTextLines(row[cIdx] || '', colW - cellPad * 2, s => current.ctx.measureText(s).width);
          cellLines.push(lines);
          maxLines = Math.max(maxLines, lines.length);
        }
        const rowH = maxLines * lineH + cellPad * 2;
        ensureSpace(rowH);
        const ctx = current.ctx;
        ctx.font = (rIdx === 0 ? '700 ' : '400 ') + fontSize + 'px "DM Sans", "Segoe UI", Arial, sans-serif';
        for (let cIdx = 0; cIdx < colCount; cIdx++) {
          const cx = marginX + cIdx * colW;
          if (rIdx === 0) {
            ctx.fillStyle = '#F3F4F6';
            ctx.fillRect(cx, cursorY, colW, rowH);
          }
          ctx.strokeStyle = '#D1D5DB';
          ctx.lineWidth = 0.8;
          ctx.strokeRect(cx, cursorY, colW, rowH);
          ctx.fillStyle = '#111827';
          ctx.textBaseline = 'top';
          cellLines[cIdx].forEach((ln, li) => {
            ctx.fillText(ln, cx + cellPad, cursorY + cellPad + li * lineH);
          });
        }
        cursorY += rowH;
      }
      cursorY += 10;
      continue;
    }

    const fontSize = b.kind === 'heading' ? (b.level === 1 ? 18 : (b.level === 2 ? 15 : 13)) : 11.5;
    const lineH = fontSize * 1.45;
    current.ctx.font = (b.bold ? '700 ' : '400 ') + fontSize + 'px "DM Sans", "Segoe UI", Arial, sans-serif';
    const lines = wrapTextLines(b.text, contentW, s => current.ctx.measureText(s).width);
    if (b.kind === 'heading') cursorY += 4;
    for (const ln of lines) {
      ensureSpace(lineH);
      const ctx = current.ctx;
      ctx.font = (b.bold ? '700 ' : '400 ') + fontSize + 'px "DM Sans", "Segoe UI", Arial, sans-serif';
      ctx.fillStyle = '#111827';
      ctx.textBaseline = 'top';
      ctx.fillText(ln, marginX, cursorY);
      cursorY += lineH;
    }
    cursorY += b.kind === 'heading' ? 6 : 5;
  }

  for (const item of canvases) {
    const dataUrl = item.c.toDataURL('image/png');
    const bin = atob(dataUrl.split(',')[1]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const png = await pdfDoc.embedPng(bytes);
    const page = pdfDoc.addPage([pageW, pageH]);
    page.drawImage(png, { x: 0, y: 0, width: pageW, height: pageH });
  }
}

async function convertWordToPdf(file) {
  if (!file || !/\.docx$/i.test(file.name)) { log(t('word2pdf_need'), 'error'); return false; }
  if (!window.JSZip) { log(t('msg_jszip_missing'), 'error'); return false; }
  try {
    log(t('word2pdf_working'));
    const zip = await window.JSZip.loadAsync(await file.arrayBuffer());
    const docFile = zip.file('word/document.xml');
    if (!docFile) throw new Error('Invalid DOCX structure (word/document.xml missing).');
    const xmlText = await docFile.async('string');
    const blocks = parseDocxBlocks(xmlText);
    if (blocks.length === 0) blocks.push({ kind: 'paragraph', bold: false, text: ' ' });

    const allText = blocks.map(b => b.kind === 'table' ? b.rows.flat().join(' ') : (b.text || '')).join(' ');
    const pdfDoc = await PDFLib.PDFDocument.create();
    const fonts = await embedPdfFontPair(pdfDoc, allText);

    if (!fonts.vector) {
      await renderDocxBlocksViaCanvas(pdfDoc, blocks);
    } else {
      const pageW = 595.28;
      const pageH = 841.89;
      const marginX = 50;
      const marginY = 54;
      const contentW = pageW - marginX * 2;
      let page = pdfDoc.addPage([pageW, pageH]);
      let cursorY = pageH - marginY;

      const ensureSpace = (needed) => {
        if (cursorY - needed < marginY) {
          page = pdfDoc.addPage([pageW, pageH]);
          cursorY = pageH - marginY;
        }
      };

      for (const b of blocks) {
        if (b.kind === 'spacer') {
          cursorY -= 8;
          continue;
        }
        if (b.kind === 'table') {
          const colCount = Math.max(...b.rows.map(r => r.length), 1);
          const colW = contentW / colCount;
          const cellPad = 6;
          const fontSize = 10;
          const lineH = 14;
          for (let rIdx = 0; rIdx < b.rows.length; rIdx++) {
            const row = b.rows[rIdx];
            const cellFont = rIdx === 0 ? fonts.bold : fonts.regular;
            const cellLines = [];
            let maxLines = 1;
            for (let cIdx = 0; cIdx < colCount; cIdx++) {
              const lines = wrapTextLines(row[cIdx] || '', colW - cellPad * 2, s => cellFont.widthOfTextAtSize(s, fontSize));
              cellLines.push(lines);
              maxLines = Math.max(maxLines, lines.length);
            }
            const rowH = maxLines * lineH + cellPad * 2;
            ensureSpace(rowH);
            const topY = cursorY;
            const bottomY = topY - rowH;
            for (let cIdx = 0; cIdx < colCount; cIdx++) {
              const cx = marginX + cIdx * colW;
              page.drawRectangle({
                x: cx,
                y: bottomY,
                width: colW,
                height: rowH,
                color: rIdx === 0 ? PDFLib.rgb(0.95, 0.96, 0.97) : undefined,
                borderColor: PDFLib.rgb(0.82, 0.84, 0.86),
                borderWidth: 0.75
              });
              cellLines[cIdx].forEach((ln, li) => {
                if (!ln) return;
                page.drawText(ln, {
                  x: cx + cellPad,
                  y: topY - cellPad - fontSize - li * lineH,
                  size: fontSize,
                  font: cellFont,
                  color: PDFLib.rgb(0.07, 0.09, 0.14)
                });
              });
            }
            cursorY -= rowH;
          }
          cursorY -= 10;
          continue;
        }

        const fontSize = b.kind === 'heading' ? (b.level === 1 ? 18 : (b.level === 2 ? 15 : 13)) : 11.5;
        const lineH = fontSize * 1.45;
        const font = b.bold ? fonts.bold : fonts.regular;
        const lines = wrapTextLines(b.text, contentW, s => font.widthOfTextAtSize(s, fontSize));
        if (b.kind === 'heading') cursorY -= 4;
        for (const ln of lines) {
          ensureSpace(lineH);
          if (ln) {
            page.drawText(ln, {
              x: marginX,
              y: cursorY - fontSize,
              size: fontSize,
              font,
              color: PDFLib.rgb(0.07, 0.09, 0.14)
            });
          }
          cursorY -= lineH;
        }
        cursorY -= b.kind === 'heading' ? 6 : 5;
      }
    }

    const out = await pdfDoc.save();
    const outName = file.name.replace(/\.docx$/i, '') + '.pdf';
    downloadBlob(new Blob([out], { type: 'application/pdf' }), outName);
    log(t('word2pdf_done') + outName, 'success');
    return true;
  } catch (err) {
    console.error(err);
    log(t('word2pdf_error') + err.message, 'error');
    return false;
  }
}

async function convertPdfToPpt(pickedFile) {
  if (!window.PptxGenJS) { log(t('msg_pptx_missing'), 'error'); return false; }
  let source = null;
  try { source = await resolvePdfSource(pickedFile); }
  catch (err) { log(err.message, 'error'); return false; }
  if (!source) { log(t('pdf2ppt_need'), 'error'); return false; }
  try {
    log(t('pdf2ppt_working'));
    const pptx = new window.PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    const slideW = 13.333;
    const slideH = 7.5;
    const margin = 0.2;
    const maxW = slideW - margin * 2;
    const maxH = slideH - margin * 2;

    for (let pageNum = 1; pageNum <= source.totalPages; pageNum++) {
      const page = await source.pdfJsDoc.getPage(pageNum);
      const vp = page.getViewport({ scale: 1.6 });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(vp.width));
      canvas.height = Math.max(1, Math.floor(vp.height));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;

      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      const slide = pptx.addSlide();
      const aspect = canvas.width / canvas.height;
      let w = maxW;
      let h = w / aspect;
      if (h > maxH) {
        h = maxH;
        w = h * aspect;
      }
      const x = (slideW - w) / 2;
      const y = (slideH - h) / 2;
      slide.addImage({ data: dataUrl, x, y, w, h });

      try {
        const info = pickedFile
          ? await extractPageItemsFromPdfJs(source.pdfJsDoc, pageNum)
          : await ensurePageText(pageNum);
        const noteText = info.items.map(i => i.str).join(' ').replace(/\s+/g, ' ').trim();
        if (noteText) slide.addNotes(noteText);
      } catch {}
    }

    const blob = await pptx.write({ outputType: 'blob' });
    const outName = (source.fileName || 'document.pdf').replace(/\.pdf$/i, '') + '.pptx';
    downloadBlob(blob, outName);
    log(t('pdf2ppt_done') + outName, 'success');
    return true;
  } catch (err) {
    console.error(err);
    log(t('pdf2ppt_error') + err.message, 'error');
    return false;
  }
}

function buildPageRowsForExcel(items) {
  const sorted = [...items].sort((a, b) => {
    const dy = b.y - a.y;
    if (Math.abs(dy) > 4) return dy;
    return a.x - b.x;
  });
  const lineGroups = [];
  let curLine = [];
  let lastY = null;
  for (const it of sorted) {
    if (lastY === null || Math.abs(it.y - lastY) <= 4) {
      curLine.push(it);
    } else {
      lineGroups.push(curLine);
      curLine = [it];
    }
    lastY = it.y;
  }
  if (curLine.length) lineGroups.push(curLine);

  const rows = [];
  for (const line of lineGroups) {
    line.sort((a, b) => a.x - b.x);
    const cells = [];
    let currentCell = '';
    let prevEnd = null;
    let prevFont = 10;
    for (const it of line) {
      const txt = it.str.trim();
      if (!txt) continue;
      if (prevEnd === null) {
        currentCell = txt;
      } else {
        const gap = it.x - prevEnd;
        const colGapThreshold = Math.max(10, prevFont * 1.1);
        if (gap > colGapThreshold) {
          cells.push(currentCell);
          currentCell = txt;
        } else {
          currentCell += (gap > 1.5 ? ' ' : '') + txt;
        }
      }
      prevEnd = it.x + it.width;
      prevFont = it.fontSize || 10;
    }
    if (currentCell) cells.push(currentCell);
    if (cells.length) rows.push(cells);
  }
  return rows.length ? rows : [['']];
}

async function convertPdfToExcel(pickedFile) {
  let source = null;
  try { source = await resolvePdfSource(pickedFile); }
  catch (err) { log(err.message, 'error'); return false; }
  if (!source) { log(t('pdf2excel_need'), 'error'); return false; }
  try {
    log(t('pdf2excel_working'));
    const allPagesRows = [];
    for (let pageNum = 1; pageNum <= source.totalPages; pageNum++) {
      const info = pickedFile
        ? await extractPageItemsFromPdfJs(source.pdfJsDoc, pageNum)
        : await ensurePageText(pageNum);
      allPagesRows.push({ pageNum, rows: buildPageRowsForExcel(info.items) });
    }

    const base = (source.fileName || 'document.pdf').replace(/\.pdf$/i, '');
    if (window.XLSX) {
      const wb = window.XLSX.utils.book_new();
      for (const sheet of allPagesRows) {
        const ws = window.XLSX.utils.aoa_to_sheet(sheet.rows);
        const maxCols = Math.max(...sheet.rows.map(r => r.length), 1);
        ws['!cols'] = Array.from({ length: maxCols }, (_, colIdx) => {
          const maxLen = Math.max(10, ...sheet.rows.map(r => String(r[colIdx] || '').length));
          return { wch: Math.min(60, maxLen + 2) };
        });
        window.XLSX.utils.book_append_sheet(wb, ws, ('Page ' + sheet.pageNum).slice(0, 31));
      }
      const out = window.XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const outName = base + '.xlsx';
      downloadBlob(new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), outName);
      log(t('pdf2excel_done') + outName, 'success');
      return true;
    }

    // CSV fallback if SheetJS CDN failed
    const csvLines = [];
    for (const sheet of allPagesRows) {
      for (const row of sheet.rows) {
        csvLines.push(row.map(c => '"' + String(c || '').replace(/"/g, '""') + '"').join(','));
      }
    }
    const outName = base + '.csv';
    downloadBlob(new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), outName);
    log(t('msg_xlsx_missing') + ' (' + outName + ')', 'success');
    return true;
  } catch (err) {
    console.error(err);
    log(t('pdf2excel_error') + err.message, 'error');
    return false;
  }
}

function parseHexRgb(hex, fallback) {
  if (!hex || !/^[0-9a-fA-F]{6}$/.test(hex)) return fallback || PDFLib.rgb(0.1, 0.12, 0.16);
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  return PDFLib.rgb(r, g, b);
}

function resolvePptRelTarget(baseDir, target) {
  const clean = (target || '').replace(/\\/g, '/');
  if (clean.startsWith('/')) return clean.slice(1);
  const parts = (baseDir + '/' + clean).split('/');
  const out = [];
  for (const p of parts) {
    if (!p || p === '.') continue;
    if (p === '..') out.pop();
    else out.push(p);
  }
  return out.join('/');
}

function parseRelsMap(relsXml, baseDir) {
  const map = new Map();
  if (!relsXml) return map;
  const doc = new DOMParser().parseFromString(relsXml, 'application/xml');
  for (const rel of xmlByLocalName(doc, 'Relationship')) {
    const id = rel.getAttribute('Id');
    const target = rel.getAttribute('Target');
    if (id && target) map.set(id, resolvePptRelTarget(baseDir, target));
  }
  return map;
}

function readXfrmPt(el) {
  const xfrm = xmlByLocalName(el, 'xfrm')[0];
  if (!xfrm) return null;
  const off = xmlDirectChildren(xfrm, 'off')[0];
  const ext = xmlDirectChildren(xfrm, 'ext')[0];
  if (!off || !ext) return null;
  const x = Number(off.getAttribute('x') || 0) / 12700;
  const y = Number(off.getAttribute('y') || 0) / 12700;
  const w = Number(ext.getAttribute('cx') || 0) / 12700;
  const h = Number(ext.getAttribute('cy') || 0) / 12700;
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;
  return { x, y, w, h };
}

async function convertPptToPdf(file) {
  if (!file || !/\.pptx$/i.test(file.name)) { log(t('ppt2pdf_need'), 'error'); return false; }
  if (!window.JSZip) { log(t('msg_jszip_missing'), 'error'); return false; }
  try {
    log(t('ppt2pdf_working'));
    const zip = await window.JSZip.loadAsync(await file.arrayBuffer());

    let slideW = 960;
    let slideH = 540;
    let orderedSlidePaths = [];

    const presFile = zip.file('ppt/presentation.xml');
    const presRelsFile = zip.file('ppt/_rels/presentation.xml.rels');
    const presRels = presRelsFile ? parseRelsMap(await presRelsFile.async('string'), 'ppt') : new Map();

    if (presFile) {
      const presDoc = new DOMParser().parseFromString(await presFile.async('string'), 'application/xml');
      const sldSz = xmlByLocalName(presDoc, 'sldSz')[0];
      if (sldSz) {
        const cx = Number(sldSz.getAttribute('cx') || 0) / 12700;
        const cy = Number(sldSz.getAttribute('cy') || 0) / 12700;
        if (cx > 50 && cy > 50) { slideW = cx; slideH = cy; }
      }
      for (const sldId of xmlByLocalName(presDoc, 'sldId')) {
        const rId = sldId.getAttribute('r:id') || sldId.getAttribute('id');
        const target = rId && presRels.get(rId);
        if (target && zip.file(target)) orderedSlidePaths.push(target);
      }
    }

    if (orderedSlidePaths.length === 0) {
      orderedSlidePaths = Object.keys(zip.files)
        .filter(p => /^ppt\/slides\/slide\d+\.xml$/i.test(p))
        .sort((a, b) => Number(a.match(/(\d+)\.xml$/)[1]) - Number(b.match(/(\d+)\.xml$/)[1]));
    }
    if (orderedSlidePaths.length === 0) throw new Error('No slides found in PPTX.');

    const parsedSlides = [];
    const allTextParts = [];

    for (const slidePath of orderedSlidePaths) {
      const slideXml = await zip.file(slidePath).async('string');
      const slideDoc = new DOMParser().parseFromString(slideXml, 'application/xml');
      const slideName = slidePath.split('/').pop();
      const relsPath = 'ppt/slides/_rels/' + slideName + '.rels';
      const relsFile = zip.file(relsPath);
      const relsMap = relsFile ? parseRelsMap(await relsFile.async('string'), 'ppt/slides') : new Map();

      let bgHex = null;
      const bgEl = xmlByLocalName(slideDoc, 'bg')[0];
      if (bgEl) {
        const clr = xmlByLocalName(bgEl, 'srgbClr')[0];
        if (clr) bgHex = clr.getAttribute('val');
      }

      const images = [];
      for (const pic of xmlByLocalName(slideDoc, 'pic')) {
        const box = readXfrmPt(pic);
        const blip = xmlByLocalName(pic, 'blip')[0];
        const rId = blip && (blip.getAttribute('r:embed') || blip.getAttribute('embed'));
        const mediaPath = rId && relsMap.get(rId);
        if (box && mediaPath && zip.file(mediaPath)) {
          images.push({ box, mediaPath });
        }
      }

      const textShapes = [];
      for (const sp of xmlByLocalName(slideDoc, 'sp')) {
        const nvPr = xmlByLocalName(sp, 'ph')[0];
        const phType = nvPr ? (nvPr.getAttribute('type') || '') : '';
        const isTitlePh = /title/i.test(phType);
        const box = readXfrmPt(sp);
        const paragraphs = [];
        for (const pEl of xmlByLocalName(sp, 'p')) {
          const runs = xmlByLocalName(pEl, 'r');
          let lineText = '';
          let sizePt = isTitlePh ? 28 : 16;
          let bold = isTitlePh;
          let colorHex = null;
          for (const r of runs) {
            const rPr = xmlDirectChildren(r, 'rPr')[0];
            if (rPr) {
              const sz = Number(rPr.getAttribute('sz') || 0);
              if (sz > 0) sizePt = sz / 100;
              if (rPr.getAttribute('b') === '1') bold = true;
              const solid = xmlDirectChildren(rPr, 'solidFill')[0];
              const srgb = solid && xmlByLocalName(solid, 'srgbClr')[0];
              if (srgb) colorHex = srgb.getAttribute('val');
            }
            for (const tEl of xmlByLocalName(r, 't')) {
              lineText += tEl.textContent || '';
            }
          }
          const cleaned = lineText.trim();
          if (cleaned) {
            paragraphs.push({ text: cleaned, sizePt, bold, colorHex });
            allTextParts.push(cleaned);
          }
        }
        if (paragraphs.length) textShapes.push({ box, paragraphs });
      }

      parsedSlides.push({ bgHex, images, textShapes });
    }

    const pdfDoc = await PDFLib.PDFDocument.create();
    const fonts = await embedPdfFontPair(pdfDoc, allTextParts.join(' '));

    for (const slide of parsedSlides) {
      const page = pdfDoc.addPage([slideW, slideH]);
      page.drawRectangle({
        x: 0,
        y: 0,
        width: slideW,
        height: slideH,
        color: slide.bgHex ? parseHexRgb(slide.bgHex, PDFLib.rgb(1, 1, 1)) : PDFLib.rgb(1, 1, 1)
      });

      for (const imgItem of slide.images) {
        try {
          const bytes = await zip.file(imgItem.mediaPath).async('uint8array');
          const lower = imgItem.mediaPath.toLowerCase();
          let embedded = null;
          if (/\.png$/.test(lower)) embedded = await pdfDoc.embedPng(bytes);
          else if (/\.(jpe?g)$/.test(lower)) embedded = await pdfDoc.embedJpg(bytes);
          if (embedded) {
            page.drawImage(embedded, {
              x: imgItem.box.x,
              y: slideH - imgItem.box.y - imgItem.box.h,
              width: imgItem.box.w,
              height: imgItem.box.h
            });
          }
        } catch {}
      }

      let flowTop = 48;
      for (const shape of slide.textShapes) {
        const box = shape.box || { x: 48, y: flowTop, w: slideW - 96, h: slideH - flowTop - 36 };
        let curTop = box.y + 4;
        for (const para of shape.paragraphs) {
          const font = para.bold ? fonts.bold : fonts.regular;
          const sizePt = Math.max(8, Math.min(para.sizePt || 16, 48));
          const lineH = sizePt * 1.32;
          const color = parseHexRgb(para.colorHex, PDFLib.rgb(0.1, 0.12, 0.16));

          let canVector = fonts.vector;
          if (canVector) {
            try { font.encodeText(para.text); } catch { canVector = false; }
          }

          if (canVector) {
            const lines = wrapTextLines(para.text, Math.max(40, box.w - 8), s => font.widthOfTextAtSize(s, sizePt));
            for (const ln of lines) {
              const baselineY = slideH - curTop - sizePt;
              if (baselineY < 16) break;
              if (ln) {
                page.drawText(ln, { x: box.x + 4, y: baselineY, size: sizePt, font, color });
              }
              curTop += lineH;
            }
          } else {
            const png = renderTextToPngBytes(para.text, sizePt, para.bold ? 'Bold' : '', Math.max(40, box.w - 8));
            const img = await pdfDoc.embedPng(png.bytes);
            const drawY = slideH - curTop - png.heightPt;
            if (drawY >= 12) {
              page.drawImage(img, {
                x: box.x + 4 - png.padPt,
                y: drawY,
                width: png.widthPt,
                height: png.heightPt
              });
            }
            curTop += lineH;
          }
          curTop += 4;
        }
        if (!shape.box) flowTop = curTop + 8;
      }
    }

    const out = await pdfDoc.save();
    const outName = file.name.replace(/\.pptx$/i, '') + '.pdf';
    downloadBlob(new Blob([out], { type: 'application/pdf' }), outName);
    log(t('ppt2pdf_done') + outName, 'success');
    return true;
  } catch (err) {
    console.error(err);
    log(t('ppt2pdf_error') + err.message, 'error');
    return false;
  }
}

function buildPdfSourcePickerHtml(inputId, listId) {
  const hasCurrent = Boolean(state.pdfLibDoc && state.fileName);
  const currentBanner = hasCurrent
    ? '<div class="tool-current-file">' + t('tool_use_current') + state.fileName.replace(/</g, '&lt;') + '</div><div class="tool-or-divider">' + t('tool_or_pick_pdf') + '</div>'
    : '';
  return currentBanner +
    '<label class="btn-secondary file-btn tool-file-label"><input type="file" id="' + inputId + '" accept=".pdf" hidden /><span>' + t('tool_pick_pdf') + '</span></label>' +
    '<div class="tool-picked-name" id="' + listId + '"></div>';
}

function runModalAction(btn, fn) {
  if (!btn) return;
  btn.onclick = async () => {
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = t('btn_working');
    try {
      const ok = await fn();
      if (ok) closeToolModal();
    } catch (err) {
      console.error(err);
      log(err.message, 'error');
    } finally {
      if (document.body.contains(btn)) {
        btn.disabled = false;
        btn.textContent = orig;
      }
    }
  };
}

function openTool(tool) {
  setActiveToolChip(tool);

  if (tool === 'edit') {
    document.getElementById('editor').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (tool === 'pdf2word') {
    if (state.pdfJsDoc) {
      document.getElementById('editor').scrollIntoView({ behavior: 'smooth', block: 'start' });
      convertToWord();
      setActiveToolChip('edit');
      return;
    }
    openToolModal(
      t('pdf2word_title'),
      t('pdf2word_desc'),
      buildPdfSourcePickerHtml('pdf2wordInput', 'pdf2wordPicked'),
      '<button class="btn-primary" id="pdf2wordGoBtn" type="button">' + t('pdf2word_btn') + '</button>'
    );
    let picked = null;
    const inp = document.getElementById('pdf2wordInput');
    const out = document.getElementById('pdf2wordPicked');
    inp.onchange = (e) => {
      picked = (e.target.files && e.target.files[0]) || null;
      out.textContent = picked ? picked.name : '';
    };
    runModalAction(document.getElementById('pdf2wordGoBtn'), () => convertToWord(picked));
    return;
  }
  if (tool === 'merge') {
    openToolModal(t('merge_title'), t('merge_desc'),
      '<label class="btn-secondary file-btn tool-file-label"><input type="file" id="mergeInput" accept=".pdf" multiple hidden /><span>' + t('merge_pick') + '</span></label><div class="merge-file-list" id="mergeList"></div>',
      '<button class="btn-primary" id="mergeGoBtn" type="button">' + t('merge_btn') + '</button>');
    const inp = document.getElementById('mergeInput');
    const list = document.getElementById('mergeList');
    let files = [];
    inp.onchange = (e) => {
      files = Array.from(e.target.files || []);
      list.innerHTML = '';
      files.forEach(f => {
        const div = document.createElement('div');
        div.className = 'merge-file-item';
        div.textContent = f.name;
        list.appendChild(div);
      });
    };
    runModalAction(document.getElementById('mergeGoBtn'), () => mergePdfs(files));
    return;
  }
  if (tool === 'split') {
    openToolModal(t('split_title'), t('split_desc'),
      buildPdfSourcePickerHtml('splitPdfInput', 'splitPdfPicked') +
      '<div class="tool-inline-row"><input id="splitRange" class="text-input" type="text" placeholder="1-3" /></div>',
      '<button class="btn-primary" id="splitGoBtn" type="button">' + t('split_btn') + '</button>');
    let picked = null;
    const inp = document.getElementById('splitPdfInput');
    const out = document.getElementById('splitPdfPicked');
    inp.onchange = (e) => {
      picked = (e.target.files && e.target.files[0]) || null;
      out.textContent = picked ? picked.name : '';
    };
    runModalAction(document.getElementById('splitGoBtn'), () => splitPdf(document.getElementById('splitRange').value, picked));
    return;
  }
  if (tool === 'compress') {
    openToolModal(t('compress_title'), t('compress_desc'),
      buildPdfSourcePickerHtml('compressPdfInput', 'compressPdfPicked'),
      '<button class="btn-primary" id="compressGoBtn" type="button">' + t('compress_btn') + '</button>');
    let picked = null;
    const inp = document.getElementById('compressPdfInput');
    const out = document.getElementById('compressPdfPicked');
    inp.onchange = (e) => {
      picked = (e.target.files && e.target.files[0]) || null;
      out.textContent = picked ? picked.name : '';
    };
    runModalAction(document.getElementById('compressGoBtn'), () => compressPdf(picked));
    return;
  }
  if (tool === 'word2pdf') {
    openToolModal(t('word2pdf_title'), t('word2pdf_desc'),
      '<label class="btn-secondary file-btn tool-file-label"><input type="file" id="word2pdfInput" accept=".docx" hidden /><span>' + t('word2pdf_pick') + '</span></label><div class="tool-picked-name" id="word2pdfPicked"></div>',
      '<button class="btn-primary" id="word2pdfGoBtn" type="button">' + t('word2pdf_btn') + '</button>');
    let picked = null;
    const inp = document.getElementById('word2pdfInput');
    const out = document.getElementById('word2pdfPicked');
    inp.onchange = (e) => {
      picked = (e.target.files && e.target.files[0]) || null;
      out.textContent = picked ? picked.name : '';
    };
    runModalAction(document.getElementById('word2pdfGoBtn'), () => convertWordToPdf(picked));
    return;
  }
  if (tool === 'pdf2ppt') {
    openToolModal(t('pdf2ppt_title'), t('pdf2ppt_desc'),
      buildPdfSourcePickerHtml('pdf2pptInput', 'pdf2pptPicked'),
      '<button class="btn-primary" id="pdf2pptGoBtn" type="button">' + t('pdf2ppt_btn') + '</button>');
    let picked = null;
    const inp = document.getElementById('pdf2pptInput');
    const out = document.getElementById('pdf2pptPicked');
    inp.onchange = (e) => {
      picked = (e.target.files && e.target.files[0]) || null;
      out.textContent = picked ? picked.name : '';
    };
    runModalAction(document.getElementById('pdf2pptGoBtn'), () => convertPdfToPpt(picked));
    return;
  }
  if (tool === 'pdf2excel') {
    openToolModal(t('pdf2excel_title'), t('pdf2excel_desc'),
      buildPdfSourcePickerHtml('pdf2excelInput', 'pdf2excelPicked'),
      '<button class="btn-primary" id="pdf2excelGoBtn" type="button">' + t('pdf2excel_btn') + '</button>');
    let picked = null;
    const inp = document.getElementById('pdf2excelInput');
    const out = document.getElementById('pdf2excelPicked');
    inp.onchange = (e) => {
      picked = (e.target.files && e.target.files[0]) || null;
      out.textContent = picked ? picked.name : '';
    };
    runModalAction(document.getElementById('pdf2excelGoBtn'), () => convertPdfToExcel(picked));
    return;
  }
  if (tool === 'ppt2pdf') {
    openToolModal(t('ppt2pdf_title'), t('ppt2pdf_desc'),
      '<label class="btn-secondary file-btn tool-file-label"><input type="file" id="ppt2pdfInput" accept=".pptx" hidden /><span>' + t('ppt2pdf_pick') + '</span></label><div class="tool-picked-name" id="ppt2pdfPicked"></div>',
      '<button class="btn-primary" id="ppt2pdfGoBtn" type="button">' + t('ppt2pdf_btn') + '</button>');
    let picked = null;
    const inp = document.getElementById('ppt2pdfInput');
    const out = document.getElementById('ppt2pdfPicked');
    inp.onchange = (e) => {
      picked = (e.target.files && e.target.files[0]) || null;
      out.textContent = picked ? picked.name : '';
    };
    runModalAction(document.getElementById('ppt2pdfGoBtn'), () => convertPptToPdf(picked));
    return;
  }
}
function wire() {
  els.pdfFile.addEventListener('change', (e) => handleFile(e.target.files && e.target.files[0]));
  els.addPageBtn.addEventListener('click', addBlankPage);
  els.addPageBtn2.addEventListener('click', addBlankPage);
  els.deletePageBtn.addEventListener('click', deleteCurrentPage);
  els.downloadBtn.addEventListener('click', downloadPdf);
  if (els.toWordBtn) els.toWordBtn.addEventListener('click', () => convertToWord());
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
  if (els.zoomOutBtn) els.zoomOutBtn.addEventListener('click', () => setZoom(state.scale - 0.2));
  if (els.zoomInBtn) els.zoomInBtn.addEventListener('click', () => setZoom(state.scale + 0.2));
  updateZoomIndicator();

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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeToolModal();
      closePremiumModal();
      closeMenu();
      closeLangMenu();
    }
  });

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
