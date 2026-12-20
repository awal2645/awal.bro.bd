(() => {
  const { fmtSize, saveBlob, dropZone, setStatus, toast, $ } = window.PDFT;
  const { seg } = window.T;
  const { PDFDocument } = PDFLib;
  let src = null;
  let fileName = 'document';
  let total = 0;
  let mode = 'extract';
  const status = $('#spStatus');

  // Returns an array of ranges, each an array of zero-based page indices.
  const parseRanges = (text) => {
    const groups = [];
    for (const part of text.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)) {
      if (part === 'odd' || part === 'even') {
        groups.push([...Array(total).keys()].filter((i) => (i % 2 === 0) === (part === 'odd')));
        continue;
      }
      const m = part.match(/^(\d+)\s*(?:-\s*(\d+|end))?$/);
      if (!m) throw new Error(`“${part}” is not a valid page or range`);
      const a = +m[1];
      const b = m[2] === undefined ? a : m[2] === 'end' ? total : +m[2];
      if (a < 1 || b < 1 || a > total || b > total) throw new Error(`Pages must be between 1 and ${total}`);
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      groups.push(Array.from({ length: hi - lo + 1 }, (_, k) => lo - 1 + k));
    }
    return groups;
  };

  const preview = () => {
    const p = $('#spPreview');
    $('#spRangeWrap').hidden = mode === 'every';
    if (mode === 'every') { setStatus(status, `${total} separate PDFs will be created (ZIP)`, 'ok'); return; }
    try {
      const groups = parseRanges($('#spRange').value);
      const pages = groups.flat();
      p.textContent = pages.length ? `Selected: ${pages.length} page${pages.length > 1 ? 's' : ''}` : ' ';
      setStatus(status, !pages.length ? 'Type the pages you want.' : mode === 'extract' ? `1 PDF with ${pages.length} pages` : `${groups.length} PDFs (ZIP)`, pages.length ? 'ok' : '');
    } catch (e) {
      p.textContent = ' ';
      setStatus(status, '✕ ' + e.message, 'err');
    }
  };

  const build = async (indices) => {
    const out = await PDFDocument.create();
    (await out.copyPages(src, indices)).forEach((pg) => out.addPage(pg));
    return out.save();
  };

  dropZone($('#spDrop'), $('#spFile'), async (list) => {
    const file = list.find((f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name));
    if (!file) return toast('Please choose a PDF file');
    try {
      src = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
    } catch {
      return toast('This PDF could not be read (damaged or password-protected)');
    }
    total = src.getPageCount();
    fileName = file.name.replace(/\.pdf$/i, '');
    $('#spDropTitle').textContent = file.name;
    $('#spDropHint').textContent = `${total} pages · ${fmtSize(file.size)} · click to choose another file`;
    $('#spOptions').hidden = false;
    if (!$('#spRange').value) $('#spRange').value = total > 1 ? `1-${Math.min(total, 3)}` : '1';
    preview();
  });

  seg($('#spMode'), (v) => { mode = v; preview(); });
  $('#spRange').addEventListener('input', preview);

  $('#spGo').addEventListener('click', async () => {
    if (!src) return;
    const btn = $('#spGo');
    btn.disabled = true;
    setStatus(status, 'Working…');
    try {
      if (mode === 'extract') {
        const pages = parseRanges($('#spRange').value).flat();
        if (!pages.length) throw new Error('Choose at least one page');
        saveBlob(new Blob([await build(pages)], { type: 'application/pdf' }), `${fileName}-pages.pdf`);
        setStatus(status, `✓ Created a PDF with ${pages.length} pages`, 'ok');
      } else {
        const groups = mode === 'every' ? [...Array(total).keys()].map((i) => [i]) : parseRanges($('#spRange').value);
        if (!groups.length) throw new Error('Choose at least one range');
        const zip = new JSZip();
        for (const g of groups) {
          const label = g.length === 1 ? `page-${g[0] + 1}` : `pages-${g[0] + 1}-${g[g.length - 1] + 1}`;
          zip.file(`${fileName}-${label}.pdf`, await build(g));
        }
        saveBlob(await zip.generateAsync({ type: 'blob' }), `${fileName}-split.zip`);
        setStatus(status, `✓ Created ${groups.length} PDFs (ZIP)`, 'ok');
      }
    } catch (e) {
      setStatus(status, '✕ ' + e.message, 'err');
    }
    btn.disabled = false;
  });
})();
