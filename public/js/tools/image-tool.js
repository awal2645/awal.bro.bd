(() => {
  const { $, $$, toast, seg } = window.T;
  const root = $('#imgTool');
  const mode = root.dataset.mode;
  const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
  const items = [];
  let resizeBy = 'px';

  const fmtSize = (b) => (b >= 1048576 ? (b / 1048576).toFixed(2) + ' MB' : (b / 1024).toFixed(1) + ' KB');
  const baseName = (name) => name.replace(/\.[^.]+$/, '');

  const outputType = (file) => {
    const v = $('#imgFormat').value;
    if (v !== 'same') return v;
    return EXT[file.type] ? file.type : 'image/png';
  };

  const targetSize = (w, h) => {
    if (mode === 'resize') {
      if (resizeBy === 'pct') {
        const p = +$('#imgPct').value / 100;
        return [Math.max(1, Math.round(w * p)), Math.max(1, Math.round(h * p))];
      }
      const tw = +$('#imgW').value || 0;
      const th = +$('#imgH').value || 0;
      if (!tw && !th) return [w, h];
      if ($('#imgLock').checked) {
        if (tw && th) { const s = Math.min(tw / w, th / h); return [Math.round(w * s), Math.round(h * s)]; }
        return tw ? [tw, Math.round(h * (tw / w))] : [Math.round(w * (th / h)), th];
      }
      return [tw || w, th || h];
    }
    if (mode === 'compress') {
      const max = +$('#imgMaxW')?.value || 0;
      if (max && w > max) return [max, Math.round(h * (max / w))];
    }
    return [w, h];
  };

  const decode = async (file) => {
    try {
      return await createImageBitmap(file, { imageOrientation: 'from-image' });
    } catch {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.src = url;
      await img.decode();
      URL.revokeObjectURL(url);
      return img;
    }
  };

  const process = async (item) => {
    const { file } = item;
    const src = item.bitmap || (item.bitmap = await decode(file));
    const [w, h] = targetSize(src.width, src.height);
    const type = outputType(file);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (type === 'image/jpeg') { ctx.fillStyle = $('#imgBg').value; ctx.fillRect(0, 0, w, h); }
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, w, h);
    const quality = +$('#imgQuality').value / 100;
    let blob = await new Promise((r) => canvas.toBlob(r, type, quality));
    let kept = false;
    // Re-encoding an already optimised file in the same format can make it bigger; keep the original then.
    if (mode === 'compress' && type === file.type && w === src.width && blob.size >= file.size) { blob = file; kept = true; }
    item.out = { blob, w, h, type, kept, name: `${baseName(file.name)}${mode === 'resize' ? `-${w}x${h}` : mode === 'compress' ? '-compressed' : ''}.${EXT[type] || 'png'}` };
  };

  const renderItem = (item) => {
    const li = item.el;
    const { out, file } = item;
    li.querySelector('.st').textContent = '';
    if (item.error) { li.querySelector('.st').textContent = '✕ ' + item.error; return; }
    if (!out) { li.querySelector('.st').textContent = 'Processing…'; return; }
    const diff = Math.round((1 - out.blob.size / file.size) * 100);
    li.querySelector('.st').innerHTML = '';
    const b = document.createElement('b');
    b.textContent = `${fmtSize(file.size)} → ${fmtSize(out.blob.size)}`;
    const span = document.createElement('span');
    span.className = 'count ' + (diff > 0 ? 'good' : diff < 0 ? 'bad' : '');
    span.textContent = out.kept ? ' already optimised — original kept' : ` ${diff > 0 ? '−' + diff : '+' + Math.abs(diff)}% · ${out.w}×${out.h} · ${EXT[out.type].toUpperCase()}`;
    li.querySelector('.st').append(b, span);
    const dl = li.querySelector('.dl');
    dl.disabled = false;
    dl.onclick = () => saveBlob(out.blob, out.name);
  };

  const saveBlob = (blob, name) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  };

  const totals = () => {
    const done = items.filter((i) => i.out);
    const before = done.reduce((a, i) => a + i.file.size, 0);
    const after = done.reduce((a, i) => a + i.out.blob.size, 0);
    $('#imgSummary').hidden = !items.length;
    $('#imgTotals').textContent = done.length
      ? `${done.length} image${done.length > 1 ? 's' : ''} · ${fmtSize(before)} → ${fmtSize(after)}${before ? ` (${after <= before ? '−' : '+'}${Math.abs(Math.round((1 - after / before) * 100))}%)` : ''}`
      : 'Processing…';
  };

  let runId = 0;
  const runAll = async () => {
    const id = ++runId;
    for (const item of items) {
      if (id !== runId) return;
      item.out = null;
      renderItem(item);
      try { await process(item); item.error = null; } catch { item.error = 'This image format is not supported by your browser.'; }
      if (id !== runId) return;
      renderItem(item);
    }
    totals();
  };

  const addFiles = (files) => {
    [...files].filter((f) => f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name)).forEach((file) => {
      const li = document.createElement('li');
      li.className = 'img-item';
      const thumb = document.createElement('img');
      thumb.alt = '';
      thumb.src = URL.createObjectURL(file);
      const info = document.createElement('div');
      const name = document.createElement('span');
      name.className = 'nm';
      name.textContent = file.name;
      const st = document.createElement('div');
      st.className = 'st';
      info.append(name, st);
      const dl = document.createElement('button');
      dl.className = 'btn dl';
      dl.type = 'button';
      dl.textContent = 'Download';
      dl.disabled = true;
      li.append(thumb, info, dl);
      $('#imgList').append(li);
      items.push({ file, el: li });
    });
    if (!items.length) return toast('Please choose image files');
    runAll();
  };

  const drop = $('#imgDrop');
  $('#imgFiles').addEventListener('change', (e) => { addFiles(e.target.files); e.target.value = ''; });
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', (e) => addFiles(e.dataTransfer.files));
  document.addEventListener('paste', (e) => { const files = [...e.clipboardData.files]; if (files.length) addFiles(files); });

  const syncControls = () => {
    const type = $('#imgFormat').value;
    $('#imgQualityWrap').hidden = type === 'image/png';
    $('#imgBgWrap').hidden = type !== 'image/jpeg';
    $('#imgQualityOut').textContent = $('#imgQuality').value;
    if ($('#imgPctOut')) $('#imgPctOut').textContent = $('#imgPct').value;
  };

  let timer;
  const changed = () => { syncControls(); clearTimeout(timer); timer = setTimeout(() => items.length && runAll(), 250); };
  $$('#imgTool select, #imgTool input:not([type=file])').forEach((el) => el.addEventListener('input', changed));
  if (mode === 'resize') {
    seg($('#imgResizeBy'), (v) => { resizeBy = v; $('#imgPx').hidden = v !== 'px'; $('#imgPctWrap').hidden = v !== 'pct'; changed(); });
  }

  $('#imgClear').addEventListener('click', () => {
    runId++;
    items.splice(0).forEach((i) => { i.bitmap?.close?.(); URL.revokeObjectURL(i.el.querySelector('img').src); });
    $('#imgList').innerHTML = '';
    $('#imgSummary').hidden = true;
  });

  $('#imgZip').addEventListener('click', async () => {
    const done = items.filter((i) => i.out);
    if (!done.length) return toast('Nothing to download yet');
    if (done.length === 1) return saveBlob(done[0].out.blob, done[0].out.name);
    const zip = new JSZip();
    const used = new Set();
    done.forEach(({ out }) => {
      let name = out.name;
      for (let n = 2; used.has(name); n++) name = out.name.replace(/(\.\w+)$/, `-${n}$1`);
      used.add(name);
      zip.file(name, out.blob);
    });
    toast('Preparing ZIP…');
    saveBlob(await zip.generateAsync({ type: 'blob' }), `images-${mode}.zip`);
  });

  syncControls();
})();
