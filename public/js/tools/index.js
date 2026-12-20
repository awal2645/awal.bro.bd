(() => {
  const { $, $$ } = window.T;
  const cards = $$('#toolGrid .t-card');
  let cat = 'all';
  let q = '';

  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (cat === 'all' || c.dataset.cat === cat) && (!q || c.dataset.search.includes(q));
      c.hidden = !ok;
      if (ok) shown++;
    });
    $('#toolEmpty').hidden = shown > 0;
  };

  $$('.t-chip').forEach((b) => b.addEventListener('click', () => {
    cat = b.dataset.cat;
    $$('.t-chip').forEach((x) => x.classList.toggle('is-active', x === b));
    apply();
  }));
  $('#toolSearch').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); apply(); });
})();
