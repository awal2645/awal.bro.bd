// Shared helpers for the PDF and image-to-PDF tools: drop zones, sortable file lists and saving.
(() => {
  const { $, toast } = window.T;

  const fmtSize = (b) => (b >= 1048576 ? (b / 1048576).toFixed(2) + ' MB' : (b / 1024).toFixed(1) + ' KB');

  const saveBlob = (blob, name) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  };

  const dropZone = (zone, input, onFiles) => {
    input.addEventListener('change', (e) => { onFiles([...e.target.files]); e.target.value = ''; });
    ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); zone.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); zone.classList.remove('is-over'); }));
    zone.addEventListener('drop', (e) => onFiles([...e.dataTransfer.files]));
  };

  // Renders `items` ({ name, meta, thumb? }) with move up / down / remove controls.
  const sortableList = (listEl, items, onChange) => {
    const render = () => {
      listEl.innerHTML = '';
      items.forEach((item, i) => {
        const li = document.createElement('li');
        li.className = 'file-item';
        if (item.thumb) {
          const img = document.createElement('img');
          img.src = item.thumb;
          img.alt = '';
          li.append(img);
        } else {
          const n = document.createElement('span');
          n.className = 'file-no';
          n.textContent = String(i + 1).padStart(2, '0');
          li.append(n);
        }
        const info = document.createElement('div');
        const nm = document.createElement('span');
        nm.className = 'nm';
        nm.textContent = item.name;
        const meta = document.createElement('span');
        meta.className = 'count';
        meta.textContent = item.meta || '';
        info.append(nm, meta);
        const ctr = document.createElement('div');
        ctr.className = 'row';
        [['↑', -1, 'Move up'], ['↓', 1, 'Move down']].forEach(([label, dir, aria]) => {
          const b = document.createElement('button');
          b.className = 'copy';
          b.type = 'button';
          b.textContent = label;
          b.setAttribute('aria-label', aria);
          b.disabled = (dir < 0 && i === 0) || (dir > 0 && i === items.length - 1);
          b.addEventListener('click', () => { const j = i + dir; [items[i], items[j]] = [items[j], items[i]]; render(); onChange(); });
          ctr.append(b);
        });
        const rm = document.createElement('button');
        rm.className = 'copy';
        rm.type = 'button';
        rm.textContent = '✕';
        rm.setAttribute('aria-label', 'Remove');
        rm.addEventListener('click', () => { const [gone] = items.splice(i, 1); if (gone.thumb) URL.revokeObjectURL(gone.thumb); render(); onChange(); });
        ctr.append(rm);
        li.append(info, ctr);
        listEl.append(li);
      });
    };
    return render;
  };

  const setStatus = (el, msg, cls = '') => { el.textContent = msg; el.className = 'status ' + cls; };

  window.PDFT = { fmtSize, saveBlob, dropZone, sortableList, setStatus, toast, $ };
})();
