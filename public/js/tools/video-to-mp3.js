(() => {
  const { $, toast } = window.T;
  const MAX_BYTES = 1024 * 1024 * 1024;
  let decoded = null;
  let baseName = 'audio';
  let mp3Url = null;

  const fmtTime = (s) => {
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };
  const setStatus = (msg, cls = '') => { $('#vmStatus').textContent = msg; $('#vmStatus').className = 'status ' + cls; };
  const setBar = (p) => { $('#vmBar').style.width = Math.round(p * 100) + '%'; $('#vmBar').style.background = 'linear-gradient(90deg,var(--c1),var(--c2))'; };

  const load = async (file) => {
    if (!file) return;
    if (file.size > MAX_BYTES) return toast('File is larger than 1 GB');
    $('#vmOptions').hidden = false;
    $('#vmResult').hidden = true;
    $('#vmGo').disabled = true;
    setBar(0);
    setStatus('Reading audio track…');
    $('#vmDropTitle').textContent = file.name;
    baseName = file.name.replace(/\.[^.]+$/, '');
    try {
      // 44.1 kHz is the most compatible MP3 rate; decodeAudioData resamples to the context rate.
      const ctx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 44100 });
      decoded = await ctx.decodeAudioData(await file.arrayBuffer());
      ctx.close();
    } catch {
      decoded = null;
      setStatus('✕ Your browser could not read the audio in this file. Try an MP4 (H.264/AAC) or WebM file.', 'err');
      return;
    }
    $('#vmDropHint').textContent = `${fmtTime(decoded.duration)} · ${(file.size / 1048576).toFixed(1)} MB · click to choose another file`;
    $('#vmStart').value = 0;
    $('#vmEnd').value = decoded.duration.toFixed(1);
    $('#vmEnd').max = decoded.duration.toFixed(1);
    $('#vmGo').disabled = false;
    setStatus(`✓ Audio found · ${fmtTime(decoded.duration)} · ${decoded.numberOfChannels === 1 ? 'mono' : 'stereo'}`, 'ok');
  };

  const drop = $('#vmDrop');
  $('#vmFile').addEventListener('change', (e) => { load(e.target.files[0]); e.target.value = ''; });
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', (e) => load(e.dataTransfer.files[0]));

  $('#vmGo').addEventListener('click', () => {
    if (!decoded) return;
    const rate = decoded.sampleRate;
    const start = Math.max(0, +$('#vmStart').value || 0);
    const end = Math.min(decoded.duration, +$('#vmEnd').value || decoded.duration);
    if (end <= start) return setStatus('✕ End must be after start.', 'err');
    const from = Math.floor(start * rate);
    const to = Math.floor(end * rate);
    const wantStereo = $('#vmChannels').value === '2' && decoded.numberOfChannels > 1;
    let channels;
    if (wantStereo) {
      channels = [decoded.getChannelData(0).slice(from, to), decoded.getChannelData(1).slice(from, to)];
    } else {
      const mono = new Float32Array(to - from);
      const n = decoded.numberOfChannels;
      for (let c = 0; c < n; c++) {
        const d = decoded.getChannelData(c);
        for (let i = 0; i < mono.length; i++) mono[i] += d[from + i] / n;
      }
      channels = [mono];
    }

    $('#vmGo').disabled = true;
    $('#vmResult').hidden = true;
    setStatus('Encoding MP3… 0%');
    setBar(0);
    const worker = new Worker('/js/tools/mp3-worker.js');
    worker.onmessage = ({ data }) => {
      if (data.progress !== undefined) {
        setBar(data.progress);
        setStatus(`Encoding MP3… ${Math.round(data.progress * 100)}%`);
        return;
      }
      worker.terminate();
      setBar(1);
      if (mp3Url) URL.revokeObjectURL(mp3Url);
      mp3Url = URL.createObjectURL(data.done);
      $('#vmAudio').src = mp3Url;
      $('#vmResult').hidden = false;
      $('#vmGo').disabled = false;
      setStatus(`✓ MP3 ready · ${fmtTime(end - start)} · ${(data.done.size / 1048576).toFixed(2)} MB`, 'ok');
    };
    worker.onerror = () => {
      worker.terminate();
      $('#vmGo').disabled = false;
      setStatus('✕ Encoding failed. Try a shorter clip or lower quality.', 'err');
    };
    worker.postMessage({ channels, sampleRate: rate, kbps: +$('#vmBitrate').value }, channels.map((c) => c.buffer));
  });

  $('#vmDownload').addEventListener('click', () => {
    if (!mp3Url) return;
    const a = document.createElement('a');
    a.href = mp3Url;
    a.download = `${baseName}.mp3`;
    a.click();
  });
})();
