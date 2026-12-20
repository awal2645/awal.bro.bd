(() => {
  const { $, seg } = window.T;

  const EN_ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const EN_SCALES = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion'];

  // Bangla numbers 0–99 are irregular, so they need a full lookup table.
  const BN = ['শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়',
    'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ',
    'বিশ', 'একুশ', 'বাইশ', 'তেইশ', 'চব্বিশ', 'পঁচিশ', 'ছাব্বিশ', 'সাতাশ', 'আটাশ', 'ঊনত্রিশ',
    'ত্রিশ', 'একত্রিশ', 'বত্রিশ', 'তেত্রিশ', 'চৌত্রিশ', 'পঁয়ত্রিশ', 'ছত্রিশ', 'সাঁইত্রিশ', 'আটত্রিশ', 'ঊনচল্লিশ',
    'চল্লিশ', 'একচল্লিশ', 'বিয়াল্লিশ', 'তেতাল্লিশ', 'চুয়াল্লিশ', 'পঁয়তাল্লিশ', 'ছেচল্লিশ', 'সাতচল্লিশ', 'আটচল্লিশ', 'ঊনপঞ্চাশ',
    'পঞ্চাশ', 'একান্ন', 'বাহান্ন', 'তিপ্পান্ন', 'চুয়ান্ন', 'পঞ্চান্ন', 'ছাপ্পান্ন', 'সাতান্ন', 'আটান্ন', 'ঊনষাট',
    'ষাট', 'একষট্টি', 'বাষট্টি', 'তেষট্টি', 'চৌষট্টি', 'পঁয়ষট্টি', 'ছেষট্টি', 'সাতষট্টি', 'আটষট্টি', 'ঊনসত্তর',
    'সত্তর', 'একাত্তর', 'বাহাত্তর', 'তিয়াত্তর', 'চুয়াত্তর', 'পঁচাত্তর', 'ছিয়াত্তর', 'সাতাত্তর', 'আটাত্তর', 'ঊনআশি',
    'আশি', 'একাশি', 'বিরাশি', 'তিরাশি', 'চুরাশি', 'পঁচাশি', 'ছিয়াশি', 'সাতাশি', 'আটাশি', 'ঊননব্বই',
    'নব্বই', 'একানব্বই', 'বিরানব্বই', 'তিরানব্বই', 'চুরানব্বই', 'পঁচানব্বই', 'ছিয়ানব্বই', 'সাতানব্বই', 'আটানব্বই', 'নিরানব্বই'];
  const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

  const toBnDigits = (s) => s.replace(/\d/g, (d) => BN_DIGITS[d]);
  const fromBnDigits = (s) => s.replace(/[০-৯]/g, (d) => BN_DIGITS.indexOf(d));

  const en99 = (n) => (n < 20 ? EN_ONES[n] : EN_TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + EN_ONES[n % 10] : ''));
  const en999 = (n) => {
    const h = Math.floor(n / 100), r = n % 100;
    return [h ? EN_ONES[h] + ' hundred' : '', r ? en99(r) : ''].filter(Boolean).join(' ');
  };
  const bn999 = (n) => {
    const h = Math.floor(n / 100), r = n % 100;
    return [h ? BN[h] + ' শত' : '', r ? BN[r] : ''].filter(Boolean).join(' ');
  };

  // South Asian grouping: crore (10^7) recurses so very large amounts still read naturally.
  const southAsian = (n, w999, w99, names) => {
    if (n === 0n) return '';
    const crore = n / 10000000n;
    let rest = n % 10000000n;
    const lakh = Number(rest / 100000n); rest %= 100000n;
    const thousand = Number(rest / 1000n);
    const below = Number(rest % 1000n);
    return [
      crore ? southAsian(crore, w999, w99, names) + ' ' + names.crore : '',
      lakh ? w99(lakh) + ' ' + names.lakh : '',
      thousand ? w99(thousand) + ' ' + names.thousand : '',
      below ? w999(below) : '',
    ].filter(Boolean).join(' ');
  };

  const international = (n) => {
    if (n === 0n) return '';
    const parts = [];
    let i = 0;
    while (n > 0n) {
      const chunk = Number(n % 1000n);
      if (chunk) parts.unshift(en999(chunk) + (EN_SCALES[i] ? ' ' + EN_SCALES[i] : ''));
      n /= 1000n;
      i++;
    }
    return parts.join(' ');
  };

  const groupBD = (intStr) => {
    if (intStr.length <= 3) return intStr;
    const last3 = intStr.slice(-3);
    return intStr.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
  };
  const groupIntl = (intStr) => intStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  const applyCase = (s, mode) => {
    if (mode === 'upper') return s.toUpperCase();
    if (mode === 'lower') return s.toLowerCase();
    return s.replace(/\b[a-z]+/g, (w) => (w === 'and' ? w : w[0].toUpperCase() + w.slice(1)));
  };

  let system = 'bd';
  let letterCase = 'title';

  const render = () => {
    const raw = fromBnDigits($('#nwIn').value).replace(/[,\s৳]/g, '').replace(/^tk\.?/i, '');
    const status = $('#nwStatus');
    const outs = ['#nwEn', '#nwBn', '#nwDigits'].map((s) => $(s));
    status.hidden = true;
    if (!raw) { outs.forEach((o) => (o.textContent = '')); $('#nwGrouped').innerHTML = '&nbsp;'; return; }
    if (!/^\d+(\.\d+)?$/.test(raw) || raw.split('.')[0].length > 21) {
      outs.forEach((o) => (o.textContent = ''));
      $('#nwGrouped').innerHTML = '&nbsp;';
      status.hidden = false;
      status.className = 'status err';
      status.textContent = 'Enter a positive number (up to 21 digits), e.g. 125050.75';
      return;
    }

    const [intRaw, decRaw = ''] = raw.split('.');
    const intStr = intRaw.replace(/^0+(?=\d)/, '');
    const n = BigInt(intStr);
    const taka = $('#nwTaka').checked;
    const grouped = system === 'bd' ? groupBD(intStr) : groupIntl(intStr);
    const shown = grouped + (decRaw ? '.' + decRaw : '');
    $('#nwGrouped').textContent = (taka ? '৳ ' : '') + shown;

    const enInt = (system === 'bd'
      ? southAsian(n, en999, en99, { crore: 'crore', lakh: 'lakh', thousand: 'thousand' })
      : international(n)) || 'zero';
    const bnInt = southAsian(n, bn999, (x) => BN[x], { crore: 'কোটি', lakh: 'লক্ষ', thousand: 'হাজার' }) || BN[0];

    let en, bn;
    if (taka) {
      const poisha = decRaw ? Number((decRaw + '0').slice(0, 2)) : 0;
      en = `${enInt} taka${poisha ? ` and ${en99(poisha)} poisha` : ''} only`;
      bn = `${bnInt} টাকা${poisha ? ` ${BN[poisha]} পয়সা` : ''} মাত্র`;
    } else {
      en = enInt + (decRaw ? ' point ' + [...decRaw].map((d) => EN_ONES[d]).join(' ') : '');
      bn = bnInt + (decRaw ? ' দশমিক ' + [...decRaw].map((d) => BN[d]).join(' ') : '');
    }

    $('#nwEn').textContent = applyCase(en, letterCase);
    $('#nwBn').textContent = bn;
    $('#nwDigits').textContent = toBnDigits(shown);
  };

  $('#nwIn').addEventListener('input', render);
  $('#nwTaka').addEventListener('change', render);
  seg($('#nwSystem'), (v) => { system = v; render(); });
  seg($('#nwCase'), (v) => { letterCase = v; render(); });

  $('#nwIn').value = '125050.75';
  render();
})();
