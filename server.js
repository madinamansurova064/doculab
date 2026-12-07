const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mammoth = require('mammoth');
const pdfParse = require('pdf-parse');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle, PageBreak, Header, Footer, PageNumber, NumberFormat } = require('docx');
const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');

const app = express();
const PORT = process.env.PORT || 3000;

const uploadDir = path.join(__dirname, 'uploads');
const outDir = path.join(__dirname, 'outputs');
for (const d of [uploadDir, outDir]) if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const safe = Date.now() + '-' + file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, safe);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_, file, cb) => {
    const ok = /\.(pdf|docx)$/i.test(file.originalname);
    cb(ok ? null : new Error('Faqat .pdf yoki .docx fayl yuklang'), ok);
  }
});

const DEFAULT_CONFIG = {
  page: { size: 'A4', margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } }, // twips
  font: { family: 'Times New Roman', size: 24, color: '1A1A1A' }, // size in half-points (24 = 12pt)
  heading1: { family: 'Times New Roman', size: 32, color: '111111', bold: true, spacingAfter: 240 },
  heading2: { family: 'Times New Roman', size: 28, color: '111111', bold: true, spacingAfter: 200 },
  paragraph: { spacingAfter: 200, line: 360, align: 'left' },
  title: { family: 'Times New Roman', size: 36, color: '111111', bold: true, align: 'center', spacingAfter: 300 },
  table: { headerFill: 'F2F2F2', headerBold: true, fontSize: 22 },
  output: { format: 'docx', fileName: 'formatted-document' }
};

function mergeDeep(base, over) {
  if (!over || typeof over !== 'object') return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const k of Object.keys(over)) {
    if (over[k] && typeof over[k] === 'object' && !Array.isArray(over[k]) && base[k] && typeof base[k] === 'object') {
      out[k] = mergeDeep(base[k], over[k]);
    } else {
      out[k] = over[k];
    }
  }
  return out;
}

function alignValue(a) {
  const m = { left: AlignmentType.LEFT, center: AlignmentType.CENTER, right: AlignmentType.RIGHT, justify: AlignmentType.JUSTIFIED, both: AlignmentType.JUSTIFIED };
  return m[(a || 'left').toLowerCase()] || AlignmentType.LEFT;
}

async function parseDocx(filePath) {
  const buffer = fs.readFileSync(filePath);
  // Extract raw text with some structure hints
  const raw = await mammoth.extractRawText({ buffer });
  const html = await mammoth.convertToHtml({ buffer });
  const blocks = htmlToBlocks(html.value || '');
  // fallback: if html gave nothing useful, use raw lines
  if (blocks.length === 0) {
    const lines = (raw.value || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    return lines.map(t => ({ type: 'paragraph', text: t }));
  }
  return blocks;
}

function htmlToBlocks(html) {
  const blocks = [];
  // very small HTML parser for mammoth output
  const tokenRe = /<(h[1-6]|p|li|table|tr|td|th|strong|b|em|i|br\s*\/?)\b[^>]*>|<\/(h[1-6]|p|li|table|tr|td|th|strong|b|em|i)>|([^<]+)/gi;
  let m;
  let current = null;
  let listMode = null;
  let inTable = false;
  let tableRows = [];
  let currentRow = [];
  let currentCell = '';
  let cellTag = null;
  const flushCurrent = () => {
    if (current && current.text.trim()) blocks.push(current);
    current = null;
  };
  // Simpler approach: split by block tags
  const blockRe = /<(h[1-6]|p|li|tr)[^>]*>([\s\S]*?)<\/\1>/gi;
  let bm;
  while ((bm = blockRe.exec(html)) !== null) {
    const tag = bm[1].toLowerCase();
    const inner = bm[2].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ').trim();
    if (!inner) continue;
    if (/^h1$/.test(tag)) blocks.push({ type: 'heading1', text: inner });
    else if (/^h[2-6]$/.test(tag)) blocks.push({ type: 'heading2', text: inner });
    else if (tag === 'li') blocks.push({ type: 'list', text: inner });
    else blocks.push({ type: 'paragraph', text: inner });
  }
  // tables
  const tableRe = /<table[^>]*>([\s\S]*?)<\/table>/gi;
  let tm;
  while ((tm = tableRe.exec(html)) !== null) {
    const rows = [];
    const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
    let rm;
    while ((rm = rowRe.exec(tm[1])) !== null) {
      const cells = [];
      const cellRe = /<(td|th)[^>]*>([\s\S]*?)<\/\1>/gi;
      let cm;
      while ((cm = cellRe.exec(rm[1])) !== null) {
        cells.push(cm[2].replace(/<[^>]+>/g, '').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ').trim());
      }
      if (cells.length) rows.push(cells);
    }
    if (rows.length) blocks.push({ type: 'table', rows });
  }
  return blocks;
}

async function parsePdf(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  const text = (data.text || '').replace(/\r/g, '');
  const lines = text.split('\n').map(s => s.trim());
  const blocks = [];
  let para = [];
  const flush = () => {
    if (para.length) {
      const t = para.join(' ').replace(/\s+/g, ' ').trim();
      if (t) blocks.push({ type: guessBlockType(t, blocks.length), text: t });
      para = [];
    }
  };
  for (const line of lines) {
    if (!line) { flush(); continue; }
    // heading heuristic: short, ALL CAPS or ends with ':' or looks like a title
    if (line.length < 90 && (/^[A-ZА-ЯЁ0-9\s"'`.,:;!?()\-]{4,}$/.test(line) && /[A-ZА-ЯЁ]/.test(line))) {
      flush();
      blocks.push({ type: blocks.length === 0 ? 'heading1' : 'heading2', text: line });
    } else if (/^[-•*]\s+/.test(line) || /^\d+[.)]\s+/.test(line)) {
      flush();
      blocks.push({ type: 'list', text: line.replace(/^[-•*]\s+/, '').replace(/^\d+[.)]\s+/, '') });
    } else {
      para.push(line);
    }
  }
  flush();
  return blocks.length ? blocks : [{ type: 'paragraph', text: text.trim().slice(0, 50000) }];
}

function guessBlockType(text, index) {
  if (index === 0 && text.length < 120) return 'heading1';
  if (text.length < 80 && !/[.!?]$/.test(text)) return 'heading2';
  return 'paragraph';
}

async function parseFile(filePath, originalName) {
  const ext = path.extname(originalName || filePath).toLowerCase();
  if (ext === '.docx') return parseDocx(filePath);
  if (ext === '.pdf') return parsePdf(filePath);
  throw new Error('Unsupported format: ' + ext);
}

function extractStyleProfileFromBlocks(blocks) {
  // Heuristic profile from content (used when no sample)
  const profile = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  const headings = blocks.filter(b => b.type === 'heading1' || b.type === 'heading2');
  if (headings.length > 0) {
    // keep defaults; could be smarter with real docx style parsing
  }
  return profile;
}

function sniffDocxStyle(filePath) {
  // Best-effort: read docx as zip (docx is zip) using built-in unzip via PowerShell not available here.
  // Instead, use mammoth's html to infer heading presence and return defaults; user can tweak in code mode.
  // We'll also try to extract fonts/sizes from raw xml by using AdmZip-free method: read buffer and regex.
  try {
    const buf = fs.readFileSync(filePath);
    const str = buf.toString('latin1');
    // try to find w:sz val and w:rFonts w:ascii
    const szMatches = [...str.matchAll(/w:sz[^>]*w:val="(\d+)"/g)].map(m => parseInt(m[1], 10)).filter(n => n >= 16 && n <= 96);
    const fontMatches = [...str.matchAll(/w:rFonts[^>]*w:ascii="([^"]+)"/g)].map(m => m[1]).filter(f => f && f.length < 40);
    const profile = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    if (fontMatches.length) {
      // most common font
      const freq = {};
      for (const f of fontMatches) freq[f] = (freq[f] || 0) + 1;
      const main = Object.entries(freq).sort((a,b)=>b[1]-a[1])[0][0];
      profile.font.family = main;
      profile.heading1.family = main;
      profile.heading2.family = main;
      profile.title.family = main;
    }
    if (szMatches.length) {
      const freq = {};
      for (const s of szMatches) freq[s] = (freq[s] || 0) + 1;
      const sorted = Object.entries(freq).sort((a,b)=>b[1]-a[1]).map(x=>parseInt(x[0],10));
      // smallest common is body, larger are headings
      const body = sorted[0] || 24;
      const big = sorted.find(s => s >= body + 4) || body + 8;
      const bigger = sorted.find(s => s >= big + 4) || big + 4;
      profile.font.size = body;
      profile.paragraph.line = Math.round(body * 15);
      profile.heading2.size = big;
      profile.heading1.size = bigger;
      profile.title.size = Math.min(bigger + 4, 72);
    }
    return profile;
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  }
}

function buildDocx(blocks, config) {
  const cfg = mergeDeep(DEFAULT_CONFIG, config || {});
  const children = [];

  for (const b of blocks) {
    if (b.type === 'heading1') {
      children.push(new Paragraph({
        spacing: { after: cfg.heading1.spacingAfter || 240 },
        children: [new TextRun({ text: b.text, bold: !!cfg.heading1.bold, size: cfg.heading1.size, font: cfg.heading1.family, color: cfg.heading1.color })]
      }));
    } else if (b.type === 'heading2') {
      children.push(new Paragraph({
        spacing: { after: cfg.heading2.spacingAfter || 200 },
        children: [new TextRun({ text: b.text, bold: !!cfg.heading2.bold, size: cfg.heading2.size, font: cfg.heading2.family, color: cfg.heading2.color })]
      }));
    } else if (b.type === 'title') {
      children.push(new Paragraph({
        alignment: alignValue(cfg.title.align),
        spacing: { after: cfg.title.spacingAfter || 300 },
        children: [new TextRun({ text: b.text, bold: !!cfg.title.bold, size: cfg.title.size, font: cfg.title.family, color: cfg.title.color })]
      }));
    } else if (b.type === 'list') {
      children.push(new Paragraph({
        spacing: { after: Math.max(80, (cfg.paragraph.spacingAfter || 200) - 80), line: cfg.paragraph.line },
        bullet: { level: 0 },
        children: [new TextRun({ text: b.text, size: cfg.font.size, font: cfg.font.family, color: cfg.font.color })]
      }));
    } else if (b.type === 'table' && Array.isArray(b.rows)) {
      const maxCols = Math.max(...b.rows.map(r => r.length), 1);
      const rows = b.rows.map((row, ri) => new TableRow({
        children: Array.from({ length: maxCols }).map((_, ci) => new TableCell({
          width: { size: Math.floor(100 / maxCols), type: WidthType.PERCENTAGE },
          shading: (ri === 0 && cfg.table.headerFill) ? { fill: cfg.table.headerFill } : undefined,
          margins: { top: 80, bottom: 80, left: 120, right: 120 },
          children: [new Paragraph({
            children: [new TextRun({
              text: row[ci] || '',
              size: cfg.table.fontSize || cfg.font.size,
              font: cfg.font.family,
              color: cfg.font.color,
              bold: ri === 0 ? !!cfg.table.headerBold : false
            })]
          })]
        }))
      }));
      children.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }));
      children.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
    } else {
      // paragraph (may contain newlines)
      const lines = String(b.text || '').split('\n');
      lines.forEach((line, idx) => {
        children.push(new Paragraph({
          alignment: alignValue(cfg.paragraph.align),
          spacing: { after: idx === lines.length - 1 ? (cfg.paragraph.spacingAfter || 200) : 80, line: cfg.paragraph.line },
          children: [new TextRun({ text: line, size: cfg.font.size, font: cfg.font.family, color: cfg.font.color })]
        }));
      });
    }
  }

  if (children.length === 0) {
    children.push(new Paragraph({ children: [new TextRun({ text: 'Hujjat bo\'sh.', size: cfg.font.size, font: cfg.font.family })] }));
  }

  const doc = new Document({
    styles: {
      default: { document: { run: { font: cfg.font.family, size: cfg.font.size, color: cfg.font.color } } }
    },
    sections: [{
      properties: {
        page: {
          margin: { top: cfg.page.margin.top, bottom: cfg.page.margin.bottom, left: cfg.page.margin.left, right: cfg.page.margin.right }
        }
      },
      children
    }]
  });
  return doc;
}

async function buildPdf(blocks, config) {
  const cfg = mergeDeep(DEFAULT_CONFIG, config || {});
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const pageMargin = { top: 72, bottom: 72, left: 72, right: 72 }; // points
  const pageSize = [595.28, 841.89]; // A4

  const wrapText = (text, maxWidth, size, usedFont) => {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      const width = usedFont.widthOfTextAtSize(test, size);
      if (width > maxWidth && line) { lines.push(line); line = w; }
      else line = test;
    }
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  };

  let page = pdfDoc.addPage(pageSize);
  let y = pageSize[1] - pageMargin.top;
  const maxWidth = pageSize[0] - pageMargin.left - pageMargin.right;

  const ensureSpace = (needed) => {
    if (y - needed < pageMargin.bottom) {
      page = pdfDoc.addPage(pageSize);
      y = pageSize[1] - pageMargin.top;
    }
  };

  for (const b of blocks) {
    if (b.type === 'table') {
      // render table as simple lines
      for (const row of (b.rows || [])) {
        const line = row.join(' | ');
        const lines = wrapText(line, maxWidth, 10, font);
        for (const ln of lines) { ensureSpace(16); page.drawText(ln, { x: pageMargin.left, y, size: 10, font, color: rgb(0.1,0.1,0.1) }); y -= 14; }
        y -= 2;
      }
      y -= 6;
      continue;
    }
    const isH1 = b.type === 'heading1' || b.type === 'title';
    const isH2 = b.type === 'heading2';
    const size = isH1 ? 18 : isH2 ? 14 : 11;
    const usedFont = (isH1 || isH2) ? fontBold : font;
    const lineHeight = size * 1.5;
    const prefix = b.type === 'list' ? '- ' : '';
    const lines = wrapText(prefix + (b.text || ''), maxWidth, size, usedFont);
    for (const ln of lines) {
      ensureSpace(lineHeight + 2);
      page.drawText(ln, { x: pageMargin.left, y, size, font: usedFont, color: rgb(0.1,0.1,0.1) });
      y -= lineHeight;
    }
    y -= isH1 ? 6 : isH2 ? 4 : 6;
  }

  return pdfDoc.save();
}

function safeName(name) {
  return String(name || 'formatted-document').replace(/[^a-zA-Z0-9._-]+/g, '_').slice(0, 80) || 'formatted-document';
}

app.get('/api/health', (_, res) => res.json({ ok: true }));

app.post('/api/analyze', upload.fields([{ name: 'source', maxCount: 1 }, { name: 'sample', maxCount: 1 }]), async (req, res) => {
  try {
    const sourceFile = req.files?.source?.[0];
    const sampleFile = req.files?.sample?.[0];
    if (!sourceFile) return res.status(400).json({ error: 'Asosiy hujjat (source) yuklanmadi.' });

    const blocks = await parseFile(sourceFile.path, sourceFile.originalname);
    let suggestedConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    let sampleInfo = null;

    if (sampleFile) {
      const ext = path.extname(sampleFile.originalname).toLowerCase();
      if (ext === '.docx') {
        suggestedConfig = sniffDocxStyle(sampleFile.path);
      } else {
        // pdf sample: keep defaults but note it
        suggestedConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
      }
      const sampleBlocks = await parseFile(sampleFile.path, sampleFile.originalname).catch(() => []);
      sampleInfo = { name: sampleFile.originalname, blockCount: sampleBlocks.length };
    } else {
      suggestedConfig = extractStyleProfileFromBlocks(blocks);
    }

    // clean uploads
    try { fs.unlinkSync(sourceFile.path); } catch {}
    if (sampleFile) try { fs.unlinkSync(sampleFile.path); } catch {}

    res.json({
      ok: true,
      source: { name: sourceFile.originalname, blockCount: blocks.length },
      sample: sampleInfo,
      blocks,
      config: suggestedConfig
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Tahlilda xatolik.' });
  }
});

app.post('/api/generate', upload.fields([{ name: 'source', maxCount: 1 }, { name: 'sample', maxCount: 1 }]), async (req, res) => {
  try {
    const sourceFile = req.files?.source?.[0];
    const sampleFile = req.files?.sample?.[0];
    const mode = (req.body.mode || 'auto').toLowerCase(); // auto | manual
    const outputFormat = (req.body.outputFormat || 'docx').toLowerCase();
    const fileName = safeName(req.body.fileName || 'formatted-document');

    let blocks = [];
    let config = JSON.parse(JSON.stringify(DEFAULT_CONFIG));

    if (sourceFile) {
      blocks = await parseFile(sourceFile.path, sourceFile.originalname);
    } else if (req.body.blocks) {
      try { blocks = JSON.parse(req.body.blocks); } catch { blocks = []; }
    }

    if (!blocks.length) {
      return res.status(400).json({ error: 'Hujjat bo\'sh yoki o\'qib bo\'lmadi.' });
    }

    // config resolution
    if (mode === 'manual' && req.body.config) {
      try {
        const userCfg = JSON.parse(req.body.config);
        config = mergeDeep(DEFAULT_CONFIG, userCfg);
      } catch (e) {
        return res.status(400).json({ error: 'Config JSON xato: ' + e.message });
      }
    } else if (mode === 'auto' && sampleFile) {
      const ext = path.extname(sampleFile.originalname).toLowerCase();
      config = ext === '.docx' ? sniffDocxStyle(sampleFile.path) : extractStyleProfileFromBlocks(blocks);
      // allow partial override
      if (req.body.config) {
        try { config = mergeDeep(config, JSON.parse(req.body.config)); } catch {}
      }
    } else {
      config = extractStyleProfileFromBlocks(blocks);
      if (req.body.config) {
        try { config = mergeDeep(config, JSON.parse(req.body.config)); } catch {}
      }
    }

    // allow output filename from config
    const outBase = safeName((config.output && config.output.fileName) || fileName);
    let buffer;
    let mime;
    let ext;
    if (outputFormat === 'pdf') {
      buffer = Buffer.from(await buildPdf(blocks, config));
      mime = 'application/pdf';
      ext = 'pdf';
    } else {
      const doc = buildDocx(blocks, config);
      buffer = await Packer.toBuffer(doc);
      mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      ext = 'docx';
    }

    const outName = outBase + '.' + ext;
    const outPath = path.join(outDir, Date.now() + '-' + outName);
    fs.writeFileSync(outPath, buffer);

    // cleanup uploads
    if (sourceFile) try { fs.unlinkSync(sourceFile.path); } catch {}
    if (sampleFile) try { fs.unlinkSync(sampleFile.path); } catch {}

    res.setHeader('Content-Type', mime);
    res.setHeader('Content-Disposition', `attachment; filename="${outName}"`);
    res.setHeader('X-Doc-Name', outName);
    const stream = fs.createReadStream(outPath);
    stream.pipe(res);
    stream.on('close', () => { try { fs.unlinkSync(outPath); } catch {} });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Generatsiyada xatolik.' });
  }
});

// Generate from edited blocks (no re-upload of source)
app.post('/api/generate-json', async (req, res) => {
  try {
    const { blocks, config, outputFormat, fileName } = req.body || {};
    if (!Array.isArray(blocks) || blocks.length === 0) {
      return res.status(400).json({ error: 'Blocks bo\'sh.' });
    }
    const cfg = mergeDeep(DEFAULT_CONFIG, config || {});
    const outBase = safeName(fileName || (cfg.output && cfg.output.fileName) || 'formatted-document');
    const fmt = (outputFormat || (cfg.output && cfg.output.format) || 'docx').toLowerCase();
    let buffer, mime, ext;
    if (fmt === 'pdf') {
      buffer = Buffer.from(await buildPdf(blocks, cfg));
      mime = 'application/pdf'; ext = 'pdf';
    } else {
      const doc = buildDocx(blocks, cfg);
      buffer = await Packer.toBuffer(doc);
      mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'; ext = 'docx';
    }
    const outName = outBase + '.' + ext;
    res.setHeader('Content-Type', mime);
    res.setHeader('Content-Disposition', `attachment; filename="${outName}"`);
    res.send(buffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Generatsiyada xatolik.' });
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Server xatoligi.' });
});

app.listen(PORT, () => {
  console.log(`DocuLab running on http://localhost:${PORT}`);
});
