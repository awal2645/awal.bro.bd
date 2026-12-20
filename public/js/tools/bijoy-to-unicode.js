import { convertBijoyToUnicode } from '/vendor/bijoy/bijoy2unicode.js';
import { ConvertToASCII } from '/vendor/bijoy/uni2bijoy.js';

const { $, seg } = window.T;
const input = $('#bjIn');
const output = $('#bjOut');
let dir = 'b2u';

// য়, ড়, ঢ় are often typed as base letter + nukta; the Bijoy map only knows the precomposed forms.
const composeNukta = (s) => s
  .replace(/\u09AF\u09BC/g, '\u09DF')
  .replace(/\u09A1\u09BC/g, '\u09DC')
  .replace(/\u09A2\u09BC/g, '\u09DD');

const LABELS = {
  b2u: ['Bijoy / SutonnyMJ text', 'Unicode Bangla', 'Unicode text works everywhere — Facebook, Gmail, Word, websites and Google search.'],
  u2b: ['Unicode Bangla text', 'Bijoy / SutonnyMJ text', 'Paste the result into a document using the SutonnyMJ font to see it as Bangla.'],
};

const render = () => {
  const text = input.value;
  output.value = dir === 'b2u' ? convertBijoyToUnicode(text) : ConvertToASCII('bijoy', composeNukta(text));
  output.classList.toggle('bn-area', dir === 'b2u');
  input.classList.toggle('bn-area', dir === 'u2b');
  $('#bjInCount').textContent = `${[...text].length} chars`;
  $('#bjOutCount').textContent = `${[...output.value].length} chars`;
  const [inLabel, outLabel, hint] = LABELS[dir];
  $('#bjInLabel').textContent = inLabel;
  $('#bjOutLabel').textContent = outLabel;
  $('#bjHint').textContent = hint;
};

const setDir = (value) => {
  dir = value;
  [...$('#bjDir').children].forEach((b) => b.classList.toggle('is-on', b.dataset.value === value));
  render();
};

seg($('#bjDir'), (v) => { input.value = output.value; setDir(v); });
input.addEventListener('input', render);
$('#bjSwap').addEventListener('click', () => { input.value = output.value; setDir(dir === 'b2u' ? 'u2b' : 'b2u'); });
$('#bjClear').addEventListener('click', () => { input.value = ''; render(); input.focus(); });
render();
