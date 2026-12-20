(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  $('#themeToggle')?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('awal-theme', root.dataset.theme);
  });

  let toastTimer;
  const toast = (msg) => {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
  };

  const copy = async (text) => {
    if (!text) return toast('Nothing to copy');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    toast('Copied to clipboard');
  };

  // <button data-copy="#outputId"> copies that element's value or text
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const target = $(btn.dataset.copy);
    if (target) copy('value' in target && target.tagName !== 'OUTPUT' ? target.value : target.textContent);
  });

  const download = (text, name, type = 'text/plain') => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const seg = (el, onChange) => {
    $$('button', el).forEach((b) => b.addEventListener('click', () => {
      $$('button', el).forEach((x) => x.classList.toggle('is-on', x === b));
      onChange(b.dataset.value);
    }));
  };

  window.T = { $, $$, toast, copy, download, seg };
})();
