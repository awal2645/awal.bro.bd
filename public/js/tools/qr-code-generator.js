(() => {
  const { $, $$, seg, copy, download, toast } = window.T;
  qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];

  const MARGIN = 4;
  let type = 'url';
  let current = null;
  let payload = '';

  const v = (id) => $(id).value.trim();
  const wifiEscape = (s) => s.replace(/([\\;,:"])/g, '\\$1');
  const vcEscape = (s) => s.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n');

  const build = () => {
    switch (type) {
      case 'url': {
        const u = v('#qrUrl');
        return u && !/^[a-z][\w+.-]*:/i.test(u) ? 'https://' + u : u;
      }
      case 'text': return $('#qrText').value;
      case 'wifi': {
        const enc = $('#qrEnc').value;
        if (!v('#qrSsid')) return '';
        return `WIFI:T:${enc};S:${wifiEscape(v('#qrSsid'))};${enc !== 'nopass' ? `P:${wifiEscape($('#qrPass').value)};` : ''}${$('#qrHidden').checked ? 'H:true;' : ''};`;
      }
      case 'whatsapp': {
        const num = v('#qrWaNum').replace(/\D/g, '');
        if (!num) return '';
        const msg = v('#qrWaMsg');
        return `https://wa.me/${num}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;
      }
      case 'email': {
        if (!v('#qrMailTo')) return '';
        const q = new URLSearchParams();
        if (v('#qrMailSub')) q.set('subject', v('#qrMailSub'));
        if (v('#qrMailBody')) q.set('body', $('#qrMailBody').value);
        const qs = q.toString().replace(/\+/g, '%20');
        return `mailto:${v('#qrMailTo')}${qs ? '?' + qs : ''}`;
      }
      case 'phone': return v('#qrTel') ? `tel:${v('#qrTel').replace(/[^\d+]/g, '')}` : '';
      case 'sms': return v('#qrSmsNum') ? `SMSTO:${v('#qrSmsNum').replace(/[^\d+]/g, '')}:${v('#qrSmsMsg')}` : '';
      case 'vcard': {
        if (!v('#qrVcName')) return '';
        const name = v('#qrVcName');
        const parts = name.split(/\s+/);
        const last = parts.length > 1 ? parts.pop() : '';
        return [
          'BEGIN:VCARD', 'VERSION:3.0',
          `N:${vcEscape(last)};${vcEscape(parts.join(' '))};;;`,
          `FN:${vcEscape(name)}`,
          v('#qrVcOrg') && `ORG:${vcEscape(v('#qrVcOrg'))}`,
          v('#qrVcTitle') && `TITLE:${vcEscape(v('#qrVcTitle'))}`,
          v('#qrVcTel') && `TEL;TYPE=CELL:${v('#qrVcTel')}`,
          v('#qrVcMail') && `EMAIL:${v('#qrVcMail')}`,
          v('#qrVcWeb') && `URL:${v('#qrVcWeb')}`,
          v('#qrVcAdr') && `ADR:;;${vcEscape(v('#qrVcAdr'))};;;;`,
          'END:VCARD',
        ].filter(Boolean).join('\n');
      }
    }
    return '';
  };

  const draw = () => {
    payload = build();
    const status = $('#qrStatus');
    const canvas = $('#qrCanvas');
    const ctx = canvas.getContext('2d');
    if (!payload) {
      current = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      status.className = 'status';
      status.textContent = 'Fill in the details to create your QR code.';
      return;
    }
    try {
      const qr = qrcode(0, $('#qrEcl').value);
      qr.addData(payload, 'Byte');
      qr.make();
      current = qr;
    } catch {
      current = null;
      status.className = 'status err';
      status.textContent = '✕ Too much data for one QR code. Shorten the text or lower the error correction.';
      return;
    }
    const n = current.getModuleCount();
    const target = +$('#qrSize').value;
    const scale = Math.max(1, Math.floor(target / (n + MARGIN * 2)));
    const px = scale * (n + MARGIN * 2);
    canvas.width = canvas.height = px;
    ctx.fillStyle = $('#qrBg').value;
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = $('#qrFg').value;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (current.isDark(r, c)) ctx.fillRect((c + MARGIN) * scale, (r + MARGIN) * scale, scale, scale);
    $('#qrSizeOut').textContent = px;
    status.className = 'status ok';
    status.textContent = `✓ ${n}×${n} modules · ${new TextEncoder().encode(payload).length} bytes · scan it with your phone camera`;
  };

  const svg = () => {
    const n = current.getModuleCount();
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (current.isDark(r, c)) d += `M${c + MARGIN} ${r + MARGIN}h1v1h-1z`;
    const size = n + MARGIN * 2;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${$('#qrBg').value}"/><path fill="${$('#qrFg').value}" d="${d}"/></svg>`;
  };

  seg($('#qrType'), (value) => {
    type = value;
    $$('.qr-fields').forEach((f) => (f.hidden = f.dataset.for !== value));
    draw();
  });
  $$('.qr-split input, .qr-split textarea, .qr-split select').forEach((el) => el.addEventListener('input', draw));

  $('#qrPng').addEventListener('click', () => {
    if (!current) return toast('Nothing to download yet');
    $('#qrCanvas').toBlob((blob) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `qr-${type}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    });
  });
  $('#qrSvg').addEventListener('click', () => (current ? download(svg(), `qr-${type}.svg`, 'image/svg+xml') : toast('Nothing to download yet')));
  $('#qrCopyData').addEventListener('click', () => copy(payload));

  draw();
})();
