(() => {
  const { $, seg, download, toast } = window.T;
  const input = $('#jfIn');
  const output = $('#jfOut');
  const status = $('#jfStatus');
  let indent = '2';
  let mode = 'beautify';

  const sortDeep = (v) => {
    if (Array.isArray(v)) return v.map(sortDeep);
    if (v && typeof v === 'object') {
      return Object.keys(v).sort((a, b) => a.localeCompare(b)).reduce((o, k) => { o[k] = sortDeep(v[k]); return o; }, {});
    }
    return v;
  };

  // Browsers word JSON errors differently and some omit the position entirely,
  // so a small scanner finds the offset of the first invalid character itself.
  const errorOffset = (s) => {
    let i = 0;
    const ws = () => { while (/\s/.test(s[i] || '')) i++; };
    const fail = () => { throw i; };
    const lit = (w) => { if (s.startsWith(w, i)) i += w.length; else fail(); };
    const str = () => {
      i++;
      while (i < s.length && s[i] !== '"') {
        if (s[i] === '\\') { i++; if (!/["\\/bfnrtu]/.test(s[i] || '')) fail(); }
        else if (s.charCodeAt(i) < 32) fail();
        i++;
      }
      if (s[i] !== '"') fail();
      i++;
    };
    const num = () => { const m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(s.slice(i)); if (!m) fail(); i += m[0].length; };
    const val = () => {
      ws();
      const c = s[i];
      if (c === '{') {
        i++; ws();
        if (s[i] === '}') { i++; return; }
        for (;;) { ws(); if (s[i] !== '"') fail(); str(); ws(); if (s[i] !== ':') fail(); i++; val(); ws(); if (s[i] === ',') { i++; continue; } if (s[i] === '}') { i++; return; } fail(); }
      }
      if (c === '[') {
        i++; ws();
        if (s[i] === ']') { i++; return; }
        for (;;) { val(); ws(); if (s[i] === ',') { i++; continue; } if (s[i] === ']') { i++; return; } fail(); }
      }
      if (c === '"') return str();
      if (c === 't') return lit('true');
      if (c === 'f') return lit('false');
      if (c === 'n') return lit('null');
      if (c === '-' || /\d/.test(c || '')) return num();
      fail();
    };
    try { val(); ws(); if (i < s.length) fail(); return null; } catch (pos) { return typeof pos === 'number' ? pos : null; }
  };

  const locate = (text) => {
    const pos = errorOffset(text);
    if (pos === null) return null;
    const before = text.slice(0, pos).split('\n');
    return { line: before.length, col: before[before.length - 1].length + 1, char: text[pos] };
  };

  const run = () => {
    const text = input.value;
    if (!text.trim()) {
      output.value = '';
      status.className = 'status';
      status.textContent = 'Paste JSON to validate it.';
      return;
    }
    try {
      let data = JSON.parse(text);
      if ($('#jfSort').checked) data = sortDeep(data);
      const space = mode === 'minify' ? 0 : indent === 'tab' ? '\t' : +indent;
      output.value = JSON.stringify(data, null, space);
      const kb = (new Blob([output.value]).size / 1024).toFixed(1);
      status.className = 'status ok';
      status.textContent = `✓ Valid JSON · ${mode === 'minify' ? 'minified' : 'formatted'} · ${kb} KB`;
    } catch (err) {
      const at = locate(text);
      output.value = '';
      status.className = 'status err';
      status.textContent = at
        ? `✕ Invalid JSON at line ${at.line}, column ${at.col}${at.char ? ` — unexpected ${JSON.stringify(at.char)}` : ' — unexpected end of input'}`
        : `✕ ${err.message.replace(/^JSON\.parse: /, '')}`;
    }
  };

  $('#jfBeautify').addEventListener('click', () => { mode = 'beautify'; run(); });
  $('#jfMinify').addEventListener('click', () => { mode = 'minify'; run(); });
  seg($('#jfIndent'), (v) => { indent = v; mode = 'beautify'; run(); });
  $('#jfSort').addEventListener('change', run);
  input.addEventListener('input', run);
  $('#jfClear').addEventListener('click', () => { input.value = ''; run(); input.focus(); });
  $('#jfSample').addEventListener('click', () => {
    input.value = '{"name":"Awal","role":"Full-Stack Developer","skills":["Laravel","React","Next.js","Linux"],"location":{"city":"Rajshahi","country":"BD"},"available":true,"projects":27}';
    mode = 'beautify';
    run();
  });
  $('#jfDownload').addEventListener('click', () => {
    if (!output.value) return toast('Nothing to download');
    download(output.value, 'formatted.json', 'application/json');
  });
})();
