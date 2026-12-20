importScripts('/vendor/lamejs/lame.min.js');

const toInt16 = (f32) => {
  const out = new Int16Array(f32.length);
  for (let i = 0; i < f32.length; i++) {
    const s = Math.max(-1, Math.min(1, f32[i]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
};

self.onmessage = ({ data }) => {
  const { channels, sampleRate, kbps } = data;
  const left = toInt16(channels[0]);
  const right = channels[1] ? toInt16(channels[1]) : null;
  const encoder = new lamejs.Mp3Encoder(right ? 2 : 1, sampleRate, kbps);
  const BLOCK = 1152;
  const parts = [];
  const total = left.length;
  let lastReport = 0;

  for (let i = 0; i < total; i += BLOCK) {
    const l = left.subarray(i, i + BLOCK);
    const buf = right ? encoder.encodeBuffer(l, right.subarray(i, i + BLOCK)) : encoder.encodeBuffer(l);
    if (buf.length) parts.push(new Uint8Array(buf));
    if (i - lastReport > sampleRate) {
      lastReport = i;
      self.postMessage({ progress: i / total });
    }
  }
  const end = encoder.flush();
  if (end.length) parts.push(new Uint8Array(end));
  self.postMessage({ done: new Blob(parts, { type: 'audio/mpeg' }) });
};
