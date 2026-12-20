(() => {
  const { fmtSize, saveBlob, dropZone, sortableList, setStatus, toast, $ } = window.PDFT;
  const { PDFDocument } = PDFLib;
  const SIZES = { a4: [595.28, 841.89], letter: [612, 792], legal: [612, 1008] };
  const images = [];
  const status = $('#ipStatus');

  const update = () => {
    $('#ipGo').disabled = !images.length;
    setStatus(status, images.length ? `${images.length} image${images.length > 1 ? 's' : ''} → ${images.length} page${images.length > 1 ? 's' : ''}` : 'Add one or more images.', images.length ? 'ok' : '');
  };
  const render = sortableList($('#ipList'), images, update);

  // pdf-lib embeds JPG and PNG directly; anything else is re-encoded as a high-quality JPG.
  const toEmbeddable = async (file, reencode = false) => {
    if (!reencode && (file.type === 'image/jpeg' || file.type === 'image/png')) return { bytes: await file.arrayBuffer(), kind: file.type };
    const bmp = await createImageBitmap(file);
    const c = document.createElement('canvas');
    c.width = bmp.width;
    c.height = bmp.height;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(bmp, 0, 0);
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.92));
    return { bytes: await blob.arrayBuffer(), kind: 'image/jpeg' };
  };

  dropZone($('#ipDrop'), $('#ipFiles'), (list) => {
    const imgs = list.filter((f) => f.type.startsWith('image/'));
    if (!imgs.length) return toast('Please choose image files');
    imgs.forEach((file) => images.push({ file, name: file.name, meta: fmtSize(file.size), thumb: URL.createObjectURL(file) }));
    render();
    update();
  });

  $('#ipGo').addEventListener('click', async () => {
    const btn = $('#ipGo');
    btn.disabled = true;
    const size = $('#ipSize').value;
    const orient = $('#ipOrient').value;
    const margin = +$('#ipMargin').value;
    try {
      const pdf = await PDFDocument.create();
      for (const [i, item] of images.entries()) {
        setStatus(status, `Adding image ${i + 1} of ${images.length}…`);
        const embed = async (reencode) => {
          const { bytes, kind } = await toEmbeddable(item.file, reencode);
          return kind === 'image/png' ? pdf.embedPng(bytes) : pdf.embedJpg(bytes);
        };
        // Some PNG/JPG variants (16-bit, interlaced, CMYK) can't be embedded as-is.
        const img = await embed(false).catch(() => embed(true));
        let pw, ph;
        if (size === 'fit') {
          [pw, ph] = [img.width + margin * 2, img.height + margin * 2];
        } else {
          [pw, ph] = SIZES[size];
          const landscape = orient === 'landscape' || (orient === 'auto' && img.width > img.height);
          if (landscape) [pw, ph] = [ph, pw];
        }
        const page = pdf.addPage([pw, ph]);
        const scale = Math.min((pw - margin * 2) / img.width, (ph - margin * 2) / img.height, size === 'fit' ? 1 : Infinity);
        const w = img.width * scale;
        const h = img.height * scale;
        page.drawImage(img, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
      }
      const bytes = await pdf.save();
      saveBlob(new Blob([bytes], { type: 'application/pdf' }), images.length === 1 ? images[0].name.replace(/\.[^.]+$/, '') + '.pdf' : 'images.pdf');
      setStatus(status, `✓ Created a ${images.length}-page PDF · ${fmtSize(bytes.length)}`, 'ok');
    } catch (e) {
      setStatus(status, '✕ Could not create the PDF: ' + (e.message || 'unsupported image'), 'err');
    }
    btn.disabled = !images.length;
  });

  $('#ipClear').addEventListener('click', () => {
    images.splice(0).forEach((i) => URL.revokeObjectURL(i.thumb));
    render();
    update();
  });
})();
