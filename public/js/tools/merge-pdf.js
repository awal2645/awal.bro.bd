(() => {
  const { fmtSize, saveBlob, dropZone, sortableList, setStatus, toast, $ } = window.PDFT;
  const { PDFDocument } = PDFLib;
  const files = [];
  const status = $('#pdfStatus');

  const update = () => {
    $('#pdfMerge').disabled = files.length < 2;
    const pages = files.reduce((a, f) => a + (f.pages || 0), 0);
    if (files.length < 2) setStatus(status, files.length ? 'Add at least one more PDF.' : 'Add at least two PDF files.');
    else setStatus(status, `${files.length} files · ${pages} pages in total · ready to merge`, 'ok');
  };
  const render = sortableList($('#pdfList'), files, update);

  const add = async (list) => {
    const pdfs = list.filter((f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name));
    if (!pdfs.length) return toast('Please choose PDF files');
    for (const file of pdfs) {
      const entry = { name: file.name, file, meta: 'Reading…' };
      files.push(entry);
      render();
      try {
        entry.bytes = await file.arrayBuffer();
        const doc = await PDFDocument.load(entry.bytes, { ignoreEncryption: true });
        entry.pages = doc.getPageCount();
        entry.meta = `${entry.pages} page${entry.pages > 1 ? 's' : ''} · ${fmtSize(file.size)}`;
      } catch {
        files.splice(files.indexOf(entry), 1);
        toast(`${file.name} could not be read (damaged or password-protected)`);
      }
      render();
      update();
    }
  };

  dropZone($('#pdfDrop'), $('#pdfFiles'), add);

  $('#pdfMerge').addEventListener('click', async () => {
    const btn = $('#pdfMerge');
    btn.disabled = true;
    setStatus(status, 'Merging…');
    try {
      const out = await PDFDocument.create();
      for (const f of files) {
        const src = await PDFDocument.load(f.bytes, { ignoreEncryption: true });
        (await out.copyPages(src, src.getPageIndices())).forEach((p) => out.addPage(p));
      }
      const bytes = await out.save();
      saveBlob(new Blob([bytes], { type: 'application/pdf' }), 'merged.pdf');
      setStatus(status, `✓ Merged ${files.length} files into ${out.getPageCount()} pages · ${fmtSize(bytes.length)}`, 'ok');
    } catch (e) {
      setStatus(status, '✕ Merging failed: ' + (e.message || 'unknown error'), 'err');
    }
    btn.disabled = files.length < 2;
  });

  $('#pdfClear').addEventListener('click', () => { files.splice(0); render(); update(); });
})();
