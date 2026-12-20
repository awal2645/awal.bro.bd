(() => {
  const { $ } = window.T;
  const C = window.BnCal;
  const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const bnDate = (b) => `${C.bn(b.day)} ${b.monthName} ${C.bn(b.year)} বঙ্গাব্দ`;
  const enDateBn = ({ y, m, d }) => `${C.bn(d)} ${C.enMonths[m - 1]} ${C.bn(y)}`;
  const enDate = ({ y, m, d }) => `${d} ${EN_MONTHS[m - 1]} ${y}`;
  const today = C.todayDhaka();

  // Today
  const tb = C.toBangla(today.y, today.m, today.d);
  const wd = C.weekday(today.y, today.m, today.d);
  const hijri = C.hijri(today.y, today.m, today.d);
  $('#bdTodayBn').textContent = bnDate(tb);
  $('#bdTodayWeek').textContent = C.weekdays[wd];
  $('#bdTodaySeason').textContent = `${tb.season}কাল`;
  $('#bdTodayEn').textContent = `${enDateBn(today)} খ্রিস্টাব্দ`;
  $('#bdTodayHijri').textContent = hijri;
  $('#bdTodayText').textContent = `আজ ${C.weekdays[wd]}, ${bnDate(tb)}, ${enDateBn(today)} খ্রিস্টাব্দ${hijri ? ', ' + hijri : ''}`;

  // Calendar view state: Bangla year + month
  let view = { year: tb.year, month: tb.month };
  let picked = null;

  const renderCal = () => {
    const { year, month } = view;
    const len = C.monthLength(year, month);
    const first = C.toGregorian(year, month, 1);
    const last = C.toGregorian(year, month, len);
    const startWd = C.weekday(first.y, first.m, first.d);
    $('#bdCalTitle').textContent = `${C.months[month]} ${C.bn(year)} · ${EN_MONTHS[first.m - 1].slice(0, 3)}–${EN_MONTHS[last.m - 1].slice(0, 3)} ${last.y}`;
    let html = C.weekdays.map((w) => `<div class="bd-wd">${w.replace('বার', '')}</div>`).join('');
    html += '<div class="bd-pad"></div>'.repeat(startWd);
    for (let d = 1; d <= len; d++) {
      const g = C.toGregorian(year, month, d);
      const cls = ['bd-day'];
      if (g.y === today.y && g.m === today.m && g.d === today.d) cls.push('is-today');
      if (picked && g.y === picked.y && g.m === picked.m && g.d === picked.d) cls.push('is-picked');
      if (C.weekday(g.y, g.m, g.d) === 5) cls.push('is-fri');
      html += `<button type="button" class="${cls.join(' ')}" data-iso="${C.iso(g)}"><b>${C.bn(d)}</b><span>${g.d} ${EN_MONTHS[g.m - 1].slice(0, 3)}</span></button>`;
    }
    $('#bdCal').innerHTML = html;
  };

  const step = (dir) => {
    let m = view.month + dir;
    let y = view.year;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    view = { year: y, month: m };
    renderCal();
  };

  // English → Bangla
  const fromEnglish = () => {
    const g = C.parseIso($('#bdEnInput').value);
    if (!g || g.y < 1800 || g.y > 2400) {
      $('#bdEnOut').textContent = '—';
      $('#bdEnExtra').textContent = '';
      return;
    }
    const b = C.toBangla(g.y, g.m, g.d);
    const w = C.weekday(g.y, g.m, g.d);
    $('#bdEnOut').textContent = `${C.weekdays[w]}, ${bnDate(b)}`;
    $('#bdEnExtra').textContent = `${b.season}কাল · ${C.hijri(g.y, g.m, g.d)}${g.y < 2019 ? ' · pre-2019 dates may differ by a day' : ''}`;
    picked = g;
    view = { year: b.year, month: b.month };
    renderCal();
  };

  // Bangla → English
  const fillDays = () => {
    const y = Number($('#bdYear').value);
    const m = +$('#bdMonth').value;
    const len = Number.isInteger(y) && y > 0 ? C.monthLength(y, m) : 31;
    const cur = Math.min(+$('#bdDay').value || 1, len);
    $('#bdDay').innerHTML = Array.from({ length: len }, (_, i) => `<option value="${i + 1}">${C.bn(i + 1)}</option>`).join('');
    $('#bdDay').value = cur;
  };
  const fromBangla = () => {
    fillDays();
    const y = +$('#bdYear').value;
    const g = Number.isInteger(y) && y >= 1200 && y <= 1800 ? C.toGregorian(y, +$('#bdMonth').value, +$('#bdDay').value) : null;
    if (!g) {
      $('#bdBnOut').textContent = '—';
      $('#bdBnExtra').textContent = 'Enter a Bangla year such as ১৪৩৩ or 1433';
      return;
    }
    const w = C.weekday(g.y, g.m, g.d);
    $('#bdBnOut').textContent = `${EN_DAYS[w]}, ${enDate(g)}`;
    $('#bdBnExtra').textContent = `${C.weekdays[w]}, ${enDateBn(g)} খ্রিস্টাব্দ`;
  };

  $('#bdMonth').innerHTML = C.months.map((m, i) => `<option value="${i}">${m}</option>`).join('');
  $('#bdMonth').value = tb.month;
  $('#bdYear').value = tb.year;
  fillDays();
  $('#bdDay').value = tb.day;

  $('#bdEnInput').value = C.iso(today);
  $('#bdEnInput').addEventListener('input', fromEnglish);
  $('#bdYear').addEventListener('input', (e) => {
    const ascii = e.target.value.replace(/[০-৯]/g, (c) => '০১২৩৪৫৬৭৮৯'.indexOf(c));
    if (ascii !== e.target.value) e.target.value = ascii;
    fromBangla();
  });
  $('#bdMonth').addEventListener('change', fromBangla);
  $('#bdDay').addEventListener('change', fromBangla);
  $('#bdPrev').addEventListener('click', () => step(-1));
  $('#bdNext').addEventListener('click', () => step(1));
  $('#bdNow').addEventListener('click', () => { view = { year: tb.year, month: tb.month }; renderCal(); });
  $('#bdCal').addEventListener('click', (e) => {
    const cell = e.target.closest('.bd-day');
    if (!cell) return;
    $('#bdEnInput').value = cell.dataset.iso;
    fromEnglish();
  });

  fromEnglish();
  fromBangla();
})();
