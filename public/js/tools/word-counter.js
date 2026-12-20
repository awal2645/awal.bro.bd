(() => {
  const { $ } = window.T;
  const input = $('#wcIn');

  const STOP = new Set(('a an the and or but if of to in on at for with by from as is are was were be been being it its this that these those i you he she we they me my your our their them his her not no so do does did have has had will would can could should than then there here what which who whom when where why how all any some more most very just also into about over out up down only own same too s t ' +
    'এবং ও আর কিন্তু যে এই সেই এটা ওটা তা তার তাদের আমি আমরা তুমি তোমরা আপনি আপনারা সে তিনি তারা কি কী না হয় হবে হয়ে ছিল আছে থেকে জন্য দিয়ে করে করা হলো হল যা যদি তবে বা এক একটি একটা কোন কোনো সব').split(/\s+/));

  const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;
  const words = (text) => segmenter
    ? [...segmenter.segment(text)].filter((s) => s.isWordLike).map((s) => s.segment)
    : text.match(/[\p{L}\p{M}\p{N}'’-]+/gu) || [];

  const duration = (mins) => {
    const secs = Math.round(mins * 60);
    if (secs < 60) return secs + 's';
    const m = Math.floor(secs / 60), s = secs % 60;
    return m < 60 ? `${m}m ${s ? s + 's' : ''}`.trim() : `${Math.floor(m / 60)}h ${m % 60}m`;
  };

  const LIMITS = [
    ['Meta title', 60], ['Meta description', 160], ['SMS (English)', 160], ['X / Twitter post', 280],
    ['Instagram caption', 2200], ['LinkedIn post', 3000], ['Facebook ad text', 125],
  ];

  const render = () => {
    const text = input.value;
    const list = words(text);
    const chars = [...text].length;
    const noSpace = [...text.replace(/\s/g, '')].length;
    const sentences = text.trim() ? (text.match(/[^.!?।]+[.!?।]+(\s|$)|[^.!?।]+$/g) || []).filter((s) => s.trim()).length : 0;
    const paras = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
    const avg = list.length ? list.reduce((a, w) => a + [...w].length, 0) / list.length : 0;

    $('#wcWords').textContent = list.length.toLocaleString();
    $('#wcChars').textContent = chars.toLocaleString();
    $('#wcNoSpace').textContent = noSpace.toLocaleString();
    $('#wcSentences').textContent = sentences.toLocaleString();
    $('#wcParas').textContent = paras.toLocaleString();
    $('#wcRead').textContent = duration(list.length / 238);
    $('#wcSpeak').textContent = duration(list.length / 150);
    $('#wcAvg').textContent = avg.toFixed(1);

    const freq = new Map();
    list.forEach((w) => {
      const k = w.toLowerCase();
      if (k.length < 2 || STOP.has(k) || /^\d+$/.test(k)) return;
      freq.set(k, (freq.get(k) || 0) + 1);
    });
    const top = [...freq].sort((a, b) => b[1] - a[1]).slice(0, 12);
    const kw = $('#wcKeywords');
    kw.innerHTML = '';
    if (!top.length) kw.innerHTML = '<li>Type something to see keyword density</li>';
    top.forEach(([w, n]) => {
      const li = document.createElement('li');
      li.textContent = w;
      const b = document.createElement('b');
      b.textContent = `${n} · ${((n / list.length) * 100).toFixed(1)}%`;
      li.append(b);
      kw.append(li);
    });

    const lim = $('#wcLimits');
    lim.innerHTML = '';
    LIMITS.forEach(([name, max]) => {
      const li = document.createElement('li');
      const ok = chars <= max;
      li.textContent = `${ok ? '✓' : '✕'} ${name}`;
      li.style.color = ok ? 'var(--good)' : 'var(--bad)';
      const b = document.createElement('b');
      b.textContent = `${chars}/${max}`;
      li.append(b);
      lim.append(li);
    });
  };

  input.addEventListener('input', render);
  $('#wcClear').addEventListener('click', () => { input.value = ''; render(); input.focus(); });
  render();
})();
