// Revised Bangladesh calendar (2019): পহেলা বৈশাখ = 14 April, বৈশাখ–আশ্বিন 31 days,
// কার্তিক–মাঘ and চৈত্র 30 days, ফাল্গুন 29 days (30 when that February is a leap year).
(() => {
  const DAY = 864e5;
  const DIGITS = '০১২৩৪৫৬৭৮৯';
  const months = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
  const seasons = ['গ্রীষ্ম', 'বর্ষা', 'শরৎ', 'হেমন্ত', 'শীত', 'বসন্ত'];
  const weekdays = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  const enMonths = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

  const bn = (v) => String(v).replace(/\d/g, (d) => DIGITS[d]);
  const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const utc = (y, m, d) => Date.UTC(y, m - 1, d);
  // Bangla year N starts on 14 April of Gregorian year N + 593.
  const monthLength = (by, bm) => (bm < 6 ? 31 : bm === 10 ? (isLeap(by + 594) ? 30 : 29) : 30);

  const toBangla = (y, m, d) => {
    const t = utc(y, m, d);
    const by = t >= utc(y, 4, 14) ? y - 593 : y - 594;
    let rest = Math.round((t - utc(by + 593, 4, 14)) / DAY);
    let bm = 0;
    while (rest >= monthLength(by, bm)) rest -= monthLength(by, bm++);
    return { year: by, month: bm, day: rest + 1, monthName: months[bm], season: seasons[Math.floor(bm / 2)] };
  };

  const toGregorian = (by, bm, bd) => {
    if (!Number.isInteger(by) || bm < 0 || bm > 11 || bd < 1 || bd > monthLength(by, bm)) return null;
    let offset = bd - 1;
    for (let i = 0; i < bm; i++) offset += monthLength(by, i);
    const t = new Date(utc(by + 593, 4, 14) + offset * DAY);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  };

  const weekday = (y, m, d) => new Date(utc(y, m, d)).getUTCDay();

  const hijri = (y, m, d) => {
    try {
      return new Intl.DateTimeFormat('bn-BD-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
        .format(new Date(utc(y, m, d)))
        .replace(/\s*(যুগ|AH|হিজরি)\s*$/u, '') + ' হিজরি';
    } catch {
      return '';
    }
  };

  const todayDhaka = () => {
    const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date()).split('-').map(Number);
    return { y, m, d };
  };

  const parseIso = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    return m ? { y: +m[1], m: +m[2], d: +m[3] } : null;
  };
  const iso = ({ y, m, d }) => `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  window.BnCal = { bn, months, seasons, weekdays, enMonths, isLeap, monthLength, toBangla, toGregorian, weekday, hijri, todayDhaka, parseIso, iso };
})();
