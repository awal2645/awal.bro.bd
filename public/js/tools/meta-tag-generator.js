(() => {
  const { $, seg } = window.T;
  let type = 'website';

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const val = (id) => $(id).value.trim();

  const counter = (el, len, good, max) => {
    el.textContent = `${len} / ${max}`;
    el.className = 'count ' + (len === 0 ? '' : len >= good[0] && len <= good[1] ? 'good' : len > max ? 'bad' : 'warn');
  };

  const hostOf = (url) => {
    try { return new URL(url).host; } catch { return ''; }
  };

  const crumb = (url) => {
    try {
      const u = new URL(url);
      return [u.host, ...u.pathname.split('/').filter(Boolean)].join(' › ');
    } catch { return 'example.com'; }
  };

  const render = () => {
    const title = val('#mtTitle');
    const desc = val('#mtDesc');
    const url = val('#mtUrl');
    const image = val('#mtImage');
    const site = val('#mtSite');
    const rawHandle = val('#mtTwitter').replace(/^@/, '');
    const handle = rawHandle ? '@' + rawHandle : '';
    const index = $('#mtIndex').checked;

    counter($('#mtTitleCount'), title.length, [30, 60], 60);
    counter($('#mtDescCount'), desc.length, [120, 160], 160);

    const host = hostOf(url);
    $('#mtSerpTitle').textContent = title || 'Your page title';
    $('#mtSerpDesc').textContent = desc || 'Your meta description will appear here.';
    $('#mtSerpSite').textContent = site || host || 'Website';
    $('#mtSerpUrl').textContent = crumb(url);
    $('#mtFav').textContent = (site || host || 'W').charAt(0).toUpperCase();
    $('#mtOgTitle').textContent = title || 'Your page title';
    $('#mtOgDesc').textContent = desc || 'Your description';
    $('#mtOgHost').textContent = host || 'example.com';
    const img = $('#mtOgImg');
    img.style.backgroundImage = /^https?:\/\//.test(image) ? `url("${image.replace(/"/g, '%22')}")` : '';
    img.textContent = image ? '' : '1200 × 630';

    const when = (cond, line) => (cond ? line : null);
    const lines = [
      '<!-- Primary meta tags -->',
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(desc)}">`,
      `<meta name="robots" content="${index ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'}">`,
      when(url, `<link rel="canonical" href="${esc(url)}">`),
      '',
      '<!-- Open Graph / Facebook / LinkedIn / WhatsApp -->',
      `<meta property="og:type" content="${type}">`,
      when(url, `<meta property="og:url" content="${esc(url)}">`),
      when(site, `<meta property="og:site_name" content="${esc(site)}">`),
      `<meta property="og:title" content="${esc(title)}">`,
      `<meta property="og:description" content="${esc(desc)}">`,
      when(image, `<meta property="og:image" content="${esc(image)}">`),
      when(image, '<meta property="og:image:width" content="1200">'),
      when(image, '<meta property="og:image:height" content="630">'),
      '',
      '<!-- X / Twitter -->',
      `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}">`,
      when(handle, `<meta name="twitter:site" content="${esc(handle)}">`),
      `<meta name="twitter:title" content="${esc(title)}">`,
      `<meta name="twitter:description" content="${esc(desc)}">`,
      when(image, `<meta name="twitter:image" content="${esc(image)}">`),
    ];
    $('#mtOut').value = lines.filter((l) => l !== null).join('\n');
  };

  ['#mtTitle', '#mtDesc', '#mtUrl', '#mtImage', '#mtSite', '#mtTwitter'].forEach((id) => $(id).addEventListener('input', render));
  $('#mtIndex').addEventListener('change', render);
  seg($('#mtType'), (v) => { type = v; render(); });
  render();
})();
