(() => {
  const { $, copy } = window.T;
  const input = $('#b6In');
  const output = $('#b6Out');
  const status = $('#b6Status');

  const setStatus = (msg, cls = '') => { status.textContent = msg; status.className = 'status ' + cls; };

  const bytesToB64 = (bytes) => {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  };

  const encode = () => {
    const bytes = new TextEncoder().encode(input.value);
    let out = bytesToB64(bytes);
    if ($('#b6Url').checked) out = out.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    output.value = out;
    setStatus(`✓ Encoded ${bytes.length.toLocaleString()} bytes → ${out.length.toLocaleString()} characters`, 'ok');
  };

  const decode = () => {
    let s = input.value.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
    if (s.startsWith('data:')) s = s.slice(s.indexOf(',') + 1);
    while (s.length % 4) s += '=';
    try {
      const bin = atob(s);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      try {
        output.value = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
        setStatus(`✓ Decoded ${bytes.length.toLocaleString()} bytes of UTF-8 text`, 'ok');
      } catch {
        output.value = [...bytes.slice(0, 2048)].map((b) => b.toString(16).padStart(2, '0')).join(' ');
        setStatus(`Decoded ${bytes.length.toLocaleString()} bytes of binary data (showing hex${bytes.length > 2048 ? ', first 2 KB' : ''})`, 'ok');
      }
    } catch {
      output.value = '';
      setStatus('✕ This is not valid Base64.', 'err');
    }
  };

  $('#b6Encode').addEventListener('click', encode);
  $('#b6Decode').addEventListener('click', decode);
  $('#b6Url').addEventListener('change', () => output.value && encode());
  $('#b6Swap').addEventListener('click', () => { [input.value, output.value] = [output.value, input.value]; setStatus('Swapped input and output.'); });
  $('#b6Clear').addEventListener('click', () => { input.value = ''; output.value = ''; setStatus('Ready.'); input.focus(); });

  let rawB64 = '';
  $('#b6File').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setStatus('✕ File is larger than 5 MB.', 'err'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const uri = reader.result;
      rawB64 = uri.slice(uri.indexOf(',') + 1);
      $('#b6FileBox').hidden = false;
      $('#b6DataUri').value = uri;
      const preview = $('#b6Preview');
      preview.hidden = !file.type.startsWith('image/');
      if (!preview.hidden) preview.src = uri;
      $('#b6FileInfo').textContent = `${file.name} · ${file.type || 'unknown type'} · ${(file.size / 1024).toFixed(1)} KB → ${(rawB64.length / 1024).toFixed(1)} KB Base64`;
    };
    reader.readAsDataURL(file);
  });
  $('#b6CopyRaw').addEventListener('click', () => copy(rawB64));

  encode();
})();
