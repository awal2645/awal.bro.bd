(() => {
  const { $, copy } = window.T;
  const SETS = {
    pwUpper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    pwLower: 'abcdefghijklmnopqrstuvwxyz',
    pwDigits: '0123456789',
    pwSymbols: '!#$%&*+-=?@^_~()[]{}<>.,:;',
  };
  const SIMILAR = /[O0Il1|]/g;

  // Rejection sampling keeps every character equally likely (no modulo bias).
  const randomInt = (max) => {
    const limit = Math.floor(0x100000000 / max) * max;
    const buf = new Uint32Array(1);
    do crypto.getRandomValues(buf); while (buf[0] >= limit);
    return buf[0] % max;
  };

  const activeSets = () => Object.keys(SETS)
    .filter((id) => $('#' + id).checked)
    .map((id) => ($('#pwSimilar').checked ? SETS[id].replace(SIMILAR, '') : SETS[id]));

  const generate = () => {
    const sets = activeSets();
    if (!sets.length) return '';
    const len = +$('#pwLen').value;
    const pool = sets.join('');
    const chars = sets.map((s) => s[randomInt(s.length)]);
    while (chars.length < len) chars.push(pool[randomInt(pool.length)]);
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.slice(0, len).join('');
  };

  const crackTime = (bits) => {
    const seconds = 2 ** bits / 2 / 1e10;
    const units = [['years', 31557600], ['days', 86400], ['hours', 3600], ['minutes', 60], ['seconds', 1]];
    if (seconds > 31557600 * 1e12) return 'longer than the age of the universe';
    for (const [name, size] of units) {
      if (seconds >= size) {
        const v = seconds / size;
        return `about ${v >= 1e6 ? v.toExponential(1) : Math.round(v).toLocaleString()} ${name}`;
      }
    }
    return 'less than a second';
  };

  const strength = () => {
    const pool = activeSets().join('').length;
    const bits = pool ? Math.round(+$('#pwLen').value * Math.log2(pool)) : 0;
    const [label, cls, color] = bits < 40 ? ['Weak', 'bad', 'var(--bad)'] : bits < 60 ? ['Fair', 'warn', 'var(--warn)'] : bits < 80 ? ['Strong', 'good', 'var(--good)'] : ['Very strong', 'good', 'linear-gradient(90deg,var(--good),var(--acid))'];
    $('#pwStrength').textContent = `${label} · ${bits} bits`;
    $('#pwStrength').className = 'count ' + cls;
    $('#pwMeter').style.width = Math.min(100, (bits / 128) * 100) + '%';
    $('#pwMeter').style.background = color;
    $('#pwCrack').textContent = bits ? `Offline brute force at 10 billion guesses/second: ${crackTime(bits)}.` : 'Select at least one character type.';
  };

  const renderList = () => {
    const list = $('#pwList');
    list.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const pw = generate();
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = pw;
      const btn = document.createElement('button');
      btn.className = 'copy';
      btn.type = 'button';
      btn.textContent = 'COPY';
      btn.addEventListener('click', () => copy(pw));
      li.append(span, btn);
      list.append(li);
    }
  };

  const refresh = () => {
    $('#pwLenOut').textContent = $('#pwLen').value;
    $('#pwOut').textContent = generate() || '—';
    strength();
    renderList();
  };

  $('#pwNew').addEventListener('click', refresh);
  $('#pwBulk').addEventListener('click', renderList);
  $('#pwLen').addEventListener('input', refresh);
  ['pwUpper', 'pwLower', 'pwDigits', 'pwSymbols', 'pwSimilar'].forEach((id) => $('#' + id).addEventListener('change', refresh));
  refresh();
})();
