(() => {
  const { $, copy, toast } = window.T;

  const SIZES = [
    ['maxresdefault', 'HD — max resolution', '1280 × 720'],
    ['sddefault', 'SD', '640 × 480'],
    ['hqdefault', 'High quality', '480 × 360'],
    ['mqdefault', 'Medium quality', '320 × 180'],
    ['default', 'Default', '120 × 90'],
  ];

  const parseId = (input) => {
    const s = input.trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|v\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
    return m ? m[1] : null;
  };

  const save = async (url, name) => {
    try {
      const res = await fetch(url, { mode: 'cors' });
      if (!res.ok) throw new Error();
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toast('Download started');
    } catch {
      window.open(url, '_blank', 'noopener');
      toast('Opened in a new tab — right-click the image and choose “Save image as”');
    }
  };

  const render = (id) => {
    const grid = $('#ytGrid');
    grid.innerHTML = '';
    grid.hidden = false;
    SIZES.forEach(([key, label, dims]) => {
      const url = `https://i.ytimg.com/vi/${id}/${key}.jpg`;
      const card = document.createElement('div');
      card.className = 'panel yt-card';
      card.innerHTML = `
        <div class="yt-img"><img alt="" loading="lazy"></div>
        <div class="row between"><div><b></b><span class="count"></span></div>
        <div class="row"><button class="copy" type="button" data-act="copy">COPY URL</button><button class="btn primary" type="button" data-act="dl">Download</button></div></div>`;
      const img = card.querySelector('img');
      img.alt = `${label} thumbnail for YouTube video ${id}`;
      img.src = url;
      card.querySelector('b').textContent = label + ' ';
      card.querySelector('.count').textContent = dims;
      // YouTube serves a 120×90 grey placeholder when a size doesn't exist for the video.
      img.addEventListener('load', () => {
        if (key !== 'default' && img.naturalWidth <= 120) {
          card.classList.add('is-missing');
          card.querySelector('.count').textContent = 'Not available for this video';
        }
      });
      card.querySelector('[data-act=copy]').addEventListener('click', () => copy(url));
      card.querySelector('[data-act=dl]').addEventListener('click', () => save(url, `youtube-${id}-${key}.jpg`));
      grid.append(card);
    });
  };

  $('#ytForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = parseId($('#ytUrl').value);
    const status = $('#ytStatus');
    if (!id) {
      status.className = 'status err';
      status.textContent = '✕ That doesn’t look like a YouTube video link.';
      $('#ytGrid').hidden = true;
      return;
    }
    status.className = 'status ok';
    status.innerHTML = '';
    status.append(`✓ Video ID: ${id} · `);
    const link = document.createElement('a');
    link.href = `https://www.youtube.com/watch?v=${id}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Open on YouTube ↗';
    link.style.textDecoration = 'underline';
    status.append(link);
    render(id);
  });

  $('#ytUrl').addEventListener('paste', () => setTimeout(() => $('#ytForm').requestSubmit(), 0));
})();
