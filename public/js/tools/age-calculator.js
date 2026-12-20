(() => {
  const { $ } = window.T;
  const C = window.BnCal;
  const DAY = 864e5;
  const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const utc = ({ y, m, d }) => Date.UTC(y, m - 1, d);
  const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
  const num = (n) => n.toLocaleString('en-US');
  const enDate = ({ y, m, d }) => `${d} ${EN_MONTHS[m - 1]} ${y}`;
  const plural = (n, w) => `${num(n)} ${w}${n === 1 ? '' : 's'}`;
  const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10] || 'th');
  // 29 Feb birthdays fall on 28 Feb in non-leap years.
  const birthdayIn = (dob, y) => ({ y, m: dob.m, d: Math.min(dob.d, daysIn(y, dob.m)) });

  // Adding months clamps to the month end (31 Jan + 1 month = 28/29 Feb), so a 29 Feb
  // birthday completes a year on 28 Feb, matching the next-birthday countdown.
  const addMonths = (a, n) => {
    const idx = a.y * 12 + (a.m - 1) + n;
    const y = Math.floor(idx / 12);
    const m = (idx % 12) + 1;
    return { y, m, d: Math.min(a.d, daysIn(y, m)) };
  };
  const diff = (a, b) => {
    let months = (b.y - a.y) * 12 + (b.m - a.m);
    if (utc(addMonths(a, months)) > utc(b)) months--;
    const days = Math.round((utc(b) - utc(addMonths(a, months))) / DAY);
    return { years: Math.floor(months / 12), months: months % 12, days };
  };

  // Date pickers: day select + month select + year text field + hidden native calendar.
  const yearOf = (key) => {
    const el = $(`#ag${key}Y`);
    const ascii = el.value.replace(/[০-৯]/g, (c) => '০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/\D/g, '');
    if (ascii !== el.value) el.value = ascii;
    return ascii.length === 4 ? +ascii : null;
  };
  const fillDays = (key) => {
    const sel = $(`#ag${key}D`);
    const len = daysIn(yearOf(key) ?? 2000, +$(`#ag${key}M`).value);
    const cur = Math.min(+sel.value || 1, len);
    if (sel.options.length !== len) {
      sel.innerHTML = Array.from({ length: len }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join('');
    }
    sel.value = cur;
  };
  const read = (key) => {
    const y = yearOf(key);
    return y ? { y, m: +$(`#ag${key}M`).value, d: +$(`#ag${key}D`).value } : null;
  };
  const write = (key, { y, m, d }) => {
    $(`#ag${key}Y`).value = y;
    $(`#ag${key}M`).value = m;
    fillDays(key);
    $(`#ag${key}D`).value = d;
  };

  ['Dob', 'On'].forEach((key) => {
    $(`#ag${key}M`).innerHTML = EN_MONTHS.map((m, i) => `<option value="${i + 1}">${m.slice(0, 3)}</option>`).join('');
    fillDays(key);
    [`#ag${key}M`, `#ag${key}Y`].forEach((s) => $(s).addEventListener('input', () => { fillDays(key); if (calculated) calc(); }));
    $(`#ag${key}D`).addEventListener('input', () => calculated && calc());
    const native = $(`#ag${key}Native`);
    native.addEventListener('change', () => {
      const v = C.parseIso(native.value);
      if (v) { write(key, v); if (calculated) calc(); }
    });
  });
  document.querySelectorAll('.ag-cal').forEach((btn) => btn.addEventListener('click', () => {
    const key = btn.dataset.for;
    const native = $(`#ag${key}Native`);
    native.value = C.iso(read(key) || (key === 'Dob' ? { y: 2000, m: 1, d: 1 } : C.todayDhaka()));
    try { native.showPicker(); } catch { native.focus(); native.click(); }
  }));

  let calculated = false;
  const fail = (msg) => {
    $('#agStatus').textContent = msg;
    $('#agStatus').hidden = false;
    $('#agOut').hidden = true;
    $('#agEmpty').hidden = false;
    return false;
  };

  const calc = () => {
    const dob = read('Dob');
    const on = read('On');
    if (!dob) return fail('Please enter the year you were born (e.g. 1998).');
    if (!on) return fail('Please enter a 4-digit year for the “age at” date.');
    if (utc(dob) > utc(on)) return fail('Date of birth can’t be after the “age at” date.');
    $('#agStatus').hidden = true;
    $('#agEmpty').hidden = true;
    $('#agOut').hidden = false;

    const a = diff(dob, on);
    const totalDays = Math.round((utc(on) - utc(dob)) / DAY);
    const totalMonths = a.years * 12 + a.months;
    $('#agY').textContent = a.years;
    $('#agM').textContent = a.months;
    $('#agD').textContent = a.days;
    $('#agBn').textContent = `${C.bn(a.years)} বছর ${C.bn(a.months)} মাস ${C.bn(a.days)} দিন`;
    $('#agCopyText').textContent = `${plural(a.years, 'year')} ${plural(a.months, 'month')} ${plural(a.days, 'day')}`;
    $('#agAltM').textContent = `${plural(totalMonths, 'month')}${a.days ? ' ' + plural(a.days, 'day') : ''}`;
    $('#agAltW').textContent = `${plural(Math.floor(totalDays / 7), 'week')}${totalDays % 7 ? ' ' + plural(totalDays % 7, 'day') : ''}`;
    $('#agAltD').textContent = plural(totalDays, 'day');
    $('#agAltH').textContent = plural(totalDays * 24, 'hour');
    $('#agAltMin').textContent = plural(totalDays * 1440, 'minute');
    $('#agAltS').textContent = plural(totalDays * 86400, 'second');

    let next = birthdayIn(dob, on.y);
    if (utc(next) < utc(on)) next = birthdayIn(dob, on.y + 1);
    const until = Math.round((utc(next) - utc(on)) / DAY);
    const span = Math.round((utc(next) - utc(birthdayIn(dob, next.y - 1))) / DAY);
    const turning = next.y - dob.y;
    if (turning === 0) {
      $('#agNext').textContent = '👶 Born today — welcome to the world!';
      $('#agNextSub').textContent = `First birthday in ${num(Math.round((utc(birthdayIn(dob, on.y + 1)) - utc(on)) / DAY))} days`;
      $('#agNextBar').style.width = '0%';
    } else if (until === 0) {
      $('#agNext').textContent = `🎉 Happy ${ordinal(turning)} birthday — it’s today!`;
      $('#agNextSub').textContent = `শুভ জন্মদিন! ${C.bn(turning)} বছর পূর্ণ হলো।`;
      $('#agNextBar').style.width = '100%';
    } else {
      const left = diff(on, next);
      const parts = [left.months && plural(left.months, 'month'), left.days && plural(left.days, 'day')].filter(Boolean).join(' ');
      $('#agNext').textContent = `${EN_DAYS[new Date(utc(next)).getUTCDay()]}, ${enDate(next)} · turning ${turning}`;
      $('#agNextSub').textContent = `${parts} to go · আর ${C.bn(until)} দিন বাকি`;
      $('#agNextBar').style.width = `${Math.round(((span - until) / span) * 100)}%`;
    }
    $('#agNextBar').style.background = 'linear-gradient(90deg,var(--c1),var(--c2))';

    const wd = new Date(utc(dob)).getUTCDay();
    $('#agBorn').textContent = `${EN_DAYS[wd]}, ${enDate(dob)}`;
    const b = C.toBangla(dob.y, dob.m, dob.d);
    $('#agBornBn').textContent = `${C.weekdays[wd]} · ${C.bn(b.day)} ${b.monthName} ${C.bn(b.year)} বঙ্গাব্দ · ${C.hijri(dob.y, dob.m, dob.d)}`;
    return true;
  };

  $('#agForm').addEventListener('submit', (e) => {
    e.preventDefault();
    calculated = calc() || calculated;
    if (calculated && window.innerWidth < 900) $('#agResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#agToday').addEventListener('click', () => { write('On', C.todayDhaka()); if (calculated) calc(); });
  $('#agReset').addEventListener('click', () => {
    calculated = false;
    $('#agDobY').value = '';
    write('Dob', { y: '', m: 1, d: 1 });
    write('On', C.todayDhaka());
    $('#agStatus').hidden = true;
    $('#agOut').hidden = true;
    $('#agEmpty').hidden = false;
    $('#agDobY').focus();
  });

  write('On', C.todayDhaka());
})();
