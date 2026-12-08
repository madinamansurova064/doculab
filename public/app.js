/* global pdfjsLib, PDFLib */
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const state = {
  pdfBytes: null,          // Uint8Array (current)
  pdfLibDoc: null,         // PDFLib.PDFDocument
  pdfJsDoc: null,          // pdfjs document
  currentPage: 1,
  totalPages: 0,
  scale: 1.4,
  pageText: new Map(),     // pageNum -> { items, joined, segments }
  matches: [],             // { pageNum, start, end, rects, text }
  activeMatch: -1,
  fileName: 'document.pdf',
  rendering: false,
  history: []
};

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
  sideTitle: document.getElementById('sideTitle')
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
    els.fileMeta.textContent = 'Fayl tanlanmagan';
    return;
  }
  els.fileMeta.textContent = state.fileName + ' — ' + state.totalPages + ' sahifa';
}

function pushHistory(label) {
  if (!state.pdfBytes) return;
  state.history.push({
    bytes: new Uint8Array(state.pdfBytes),
    currentPage: state.currentPage,
    fileName: state.fileName,
    label: label || 'amal'
  });
  if (state.history.length > 30) state.history.shift();
}

async function undo() {
  if (!state.history.length) {
    log('Ortga qaytarish uchun amal yo\'q.', 'error');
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
  log('Ortga qaytarildi: ' + (prev.label || 'amal'), 'success');
}

function updatePageIndicator() {
  els.pageIndicator.textContent = (state.totalPages ? state.currentPage : 0) + ' / ' + state.totalPages;
}

function syncPageList() {
  els.pageList.innerHTML = '';
  if (!state.pdfLibDoc || state.totalPages === 0) {
    els.pageList.innerHTML = '<div class="log-item muted">Sahifalar ro\'yxati bu yerda ko\'rinadi.</div>';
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
    left.textContent = 'Sahifa ' + num;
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
  log('PDF yuklandi: ' + state.fileName + ' (' + state.totalPages + ' sahifa)', 'success');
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
  els.matchInfo.textContent = 'Topilmalar: ' + total + (total ? ' | Joriy: ' + active + '/' + total : '');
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
    log('Sahifani chizishda xatolik: ' + err.message, 'error');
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
  if (!state.pdfJsDoc) { log('Avval PDF yuklang.', 'error'); return; }
  if (!q.trim()) { log('Qidiriladigan matnni kiriting.', 'error'); return; }
  await buildMatches(q);
  updateMatchInfo();
  if (state.matches.length === 0) {
    clearMarkup();
    log('Topilmadi: "' + q + '"', 'error');
    return;
  }
  state.activeMatch = 0;
  const m = state.matches[0];
  await goToPage(m.pageNum);
  drawMatches();
  scrollActiveMatchIntoView();
  focusReplaceInput();
  log('Topildi: ' + state.matches.length + ' ta joy. Kursor birinchi topilmaga olib borildi.', 'success');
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
  if (!state.pdfJsDoc) { log('Avval PDF yuklang.', 'error'); return; }
  if (state.matches.length === 0) { log('Avval "Topish" tugmasini bosing.', 'error'); return; }
  if (state.activeMatch < 0) state.activeMatch = 0;
  const m = state.matches[state.activeMatch];
  if (!m) return;

  const oldText = m.text;
  const newText = els.replaceInput.value;
  if (newText === oldText) { log('Yangi matn eski matn bilan bir xil.', 'error'); return; }

  try {
    pushHistory('matn almashtirish');
    await applyReplacementToMatch(state.activeMatch);
    await commitPdfChanges('Almashtirildi: "' + oldText + '" → "' + newText + '" (sahifa ' + m.pageNum + ')');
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
    log('Almashtirishda xatolik: ' + err.message, 'error');
  }
}

async function replaceAll() {
  if (!state.pdfJsDoc) { log('Avval PDF yuklang.', 'error'); return; }
  if (state.matches.length === 0) { await findMatches(); }
  if (state.matches.length === 0) return;

  const newText = els.replaceInput.value;
  const q = els.findInput.value;
  if (newText === q) { log('Yangi matn eski matn bilan bir xil.', 'error'); return; }

  try {
    pushHistory('hammasini almashtirish');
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

    await commitPdfChanges('Hammasi almashtirildi: ' + count + ' ta joy ("' + q + '" → "' + newText + '")');
    await buildMatches(q);
    state.activeMatch = state.matches.length ? 0 : -1;
    updateMatchInfo();
    await renderCurrentPage();
  } catch (err) {
    console.error(err);
    log('Ommaviy almashtirishda xatolik: ' + err.message, 'error');
  }
}

async function addBlankPage() {
  if (!state.pdfLibDoc) { log('Avval PDF yuklang.', 'error'); return; }
  try {
    pushHistory('sahifa qo\'shish');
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
    await commitPdfChanges('Yangi bo\'sh sahifa qo\'shildi (' + (state.totalPages) + '-sahifa).');
    await goToPage(state.totalPages);
  } catch (err) {
    console.error(err);
    log('Sahifa qo\'shishda xatolik: ' + err.message, 'error');
  }
}

async function deleteCurrentPage() {
  if (!state.pdfLibDoc) { log('Avval PDF yuklang.', 'error'); return; }
  if (state.totalPages <= 1) { log('Kamida 1 ta sahifa qolishi kerak.', 'error'); return; }
  try {
    pushHistory('sahifa o\'chirish');
    const idx = state.currentPage - 1;
    state.pdfLibDoc.removePage(idx);
    await commitPdfChanges('Sahifa o\'chirildi: ' + (idx + 1));
    state.currentPage = Math.min(state.currentPage, state.totalPages);
    await goToPage(state.currentPage);
  } catch (err) {
    console.error(err);
    log('Sahifani o\'chirishda xatolik: ' + err.message, 'error');
  }
}

async function convertToWord() {
  if (!state.pdfJsDoc) { log('Avval PDF yuklang.', 'error'); return; }
  const docxLib = window.docx;
  if (!docxLib) { log('DOCX kutubxonasi yuklanmadi. Internetni tekshiring.', 'error'); return; }
  try {
    log('PDF Word (DOCX) ga aylantirilmoqda...');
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
    log('Word (DOCX) tayyor: ' + outName, 'success');
  } catch (err) {
    console.error(err);
    log('PDF -> Word xatolik: ' + err.message, 'error');
  }
}

async function downloadPdf() {
  if (!state.pdfLibDoc) { log('Avval PDF yuklang.', 'error'); return; }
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
    log('PDF yuklab olindi: ' + a.download, 'success');
  } catch (err) {
    console.error(err);
    log('Yuklab olishda xatolik: ' + err.message, 'error');
  }
}

async function handleFile(file) {
  if (!file) return;
  if (!/\.pdf$/i.test(file.name)) {
    log('Faqat .pdf fayl yuklang.', 'error');
    return;
  }
  try {
    log('PDF o\'qilmoqda: ' + file.name);
    const buf = await file.arrayBuffer();
    await loadPdfBytes(buf, file.name);
  } catch (err) {
    console.error(err);
    log('PDFni ochishda xatolik: ' + err.message, 'error');
  }
}

function applyTheme(theme) {
  const night = theme === 'night';
  document.body.classList.toggle('theme-night', night);
  if (els.themeLabel) els.themeLabel.textContent = night ? 'Kun' : 'Tun';
  if (els.themeIcon) els.themeIcon.textContent = night ? '☀' : '◐';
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

function setSideSection(name) {
  const sections = ['edit', 'pages', 'status'];
  sections.forEach((s) => {
    const el = document.getElementById('section-' + s);
    if (el) el.style.display = (s === name) ? 'block' : 'none';
  });
  const titles = { edit: 'Matnni tuzatish', pages: 'Sahifalar', status: 'Holat' };
  if (els.sideTitle) els.sideTitle.textContent = titles[name] || 'Matnni tuzatish';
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

function wire() {
  els.pdfFile.addEventListener('change', (e) => handleFile(e.target.files && e.target.files[0]));
  els.addPageBtn.addEventListener('click', addBlankPage);
  els.addPageBtn2.addEventListener('click', addBlankPage);
  els.deletePageBtn.addEventListener('click', deleteCurrentPage);
  els.downloadBtn.addEventListener('click', downloadPdf);
  if (els.toWordBtn) els.toWordBtn.addEventListener('click', convertToWord);
  if (els.undoBtn) els.undoBtn.addEventListener('click', undo);
  if (els.themeToggle) els.themeToggle.addEventListener('click', toggleTheme);

  if (els.menuBtn) els.menuBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(); });
  document.querySelectorAll('.menu-item[data-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSideSection(btn.dataset.section);
      closeMenu();
    });
  });
  document.addEventListener('click', (e) => {
    if (!els.menuDropdown || !els.menuBtn) return;
    if (!els.menuDropdown.contains(e.target) && !els.menuBtn.contains(e.target)) closeMenu();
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

  // drag and drop onto viewer
  const shell = els.viewerShell;
  shell.addEventListener('dragover', (e) => { e.preventDefault(); shell.style.borderColor = '#C6A46A'; });
  shell.addEventListener('dragleave', () => { shell.style.borderColor = '#111111'; });
  shell.addEventListener('drop', (e) => {
    e.preventDefault();
    shell.style.borderColor = '#111111';
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    handleFile(file);
  });
}

initTheme();
setSideSection('edit');
wire();
