(() => {
  const { $, copy } = window.T;
  const form = $('#fbForm');
  const input = $('#fbUrl');
  const status = $('#fbStatus');
  const go = $('#fbGo');
  const token = document.querySelector('meta[name="csrf-token"]').content;
  const FB_LINK = /^(https?:\/\/)?([a-z0-9-]+\.)*(facebook\.com|fb\.watch|fb\.com)\//i;
  let busy = false;

  const setStatus = (msg, cls = '') => { status.textContent = msg; status.className = 'status ' + cls; };
  const fmtDur = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  const render = (data) => {
    $('#fbTitle').textContent = data.title || 'Facebook video';
    const sd = data.formats.find((f) => f.quality === 'SD') || data.formats[0];
    $('#fbPreview').href = sd.url;
    $('#fbThumb').hidden = !data.thumbnail;
    if (data.thumbnail) $('#fbThumb').src = data.thumbnail;
    $('#fbDur').hidden = !data.duration;
    if (data.duration) $('#fbDur').textContent = fmtDur(data.duration);

    const box = $('#fbFormats');
    box.innerHTML = '';
    data.formats.forEach((f) => {
      const row = document.createElement('div');
      row.className = 'fb-format';
      const info = document.createElement('div');
      info.innerHTML = f.quality === 'HD'
        ? '<b>HD</b><span>Best quality · MP4 with sound</span>'
        : '<b>SD</b><span>Smaller file · plays on every phone</span>';
      const actions = document.createElement('div');
      actions.className = 'row';
      const cp = document.createElement('button');
      cp.type = 'button';
      cp.className = 'copy';
      cp.textContent = 'COPY LINK';
      cp.addEventListener('click', () => copy(f.url));
      const dl = document.createElement('a');
      dl.className = 'btn primary';
      dl.href = f.download;
      dl.rel = 'noreferrer';
      dl.textContent = `Download ${f.quality}`;
      actions.append(cp, dl);
      row.append(info, actions);
      box.append(row);
    });
    $('#fbResult').hidden = false;
  };

  const run = async () => {
    const url = input.value.trim();
    if (!url) return setStatus('Paste a Facebook video link first.', 'err');
    if (!FB_LINK.test(url)) return setStatus('✕ That doesn’t look like a Facebook link. Copy it from the video’s Share → Copy link.', 'err');
    if (busy) return;
    busy = true;
    go.disabled = true;
    go.textContent = 'Fetching…';
    setStatus('Looking up the video on Facebook…');
    try {
      const res = await fetch(form.dataset.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': token },
        body: JSON.stringify({ url }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 419) throw new Error('Your session expired. Please refresh the page and try again.');
      if (!res.ok) throw new Error(data.message || 'Something went wrong. Please try again.');
      render(data);
      setStatus(`✓ Found ${data.formats.map((f) => f.quality).join(' + ')} · tap a button to download`, 'ok');
      if (window.innerWidth < 900) $('#fbResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {
      $('#fbResult').hidden = true;
      setStatus('✕ ' + (e.message === 'Failed to fetch' ? 'Network error. Check your connection and try again.' : e.message), 'err');
    } finally {
      busy = false;
      go.disabled = false;
      go.textContent = 'Download';
    }
  };

  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  input.addEventListener('paste', () => setTimeout(run, 30));
  $('#fbPaste').addEventListener('click', async () => {
    try {
      input.value = (await navigator.clipboard.readText()).trim();
      run();
    } catch {
      input.focus();
      setStatus('Long-press the box and choose Paste.');
    }
  });
})();
