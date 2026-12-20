<div class="panel stack">
  <div class="row between">
    <div class="row">
      <button class="btn primary" id="b6Encode" type="button">Encode →</button>
      <button class="btn" id="b6Decode" type="button">← Decode</button>
      <label class="check"><input type="checkbox" id="b6Url"> URL-safe (- _ no padding)</label>
    </div>
    <div class="row">
      <button class="btn" id="b6Swap" type="button">⇅ Swap</button>
      <button class="btn" id="b6Clear" type="button">Clear</button>
    </div>
  </div>
  <div class="split">
    <div>
      <label class="label" for="b6In">Input</label>
      <textarea class="area" id="b6In" spellcheck="false" placeholder="Type text to encode, or paste Base64 to decode">Hello from Rajshahi! আমি বাংলায় লিখছি 🚀</textarea>
    </div>
    <div>
      <div class="label"><span>Output</span></div>
      <textarea class="area out" id="b6Out" spellcheck="false" readonly aria-label="Base64 output"></textarea>
    </div>
  </div>
  <div class="row between">
    <div class="status" id="b6Status">Ready.</div>
    <button class="btn" type="button" data-copy="#b6Out">Copy output</button>
  </div>
</div>

<div class="panel stack" style="margin-top:16px">
  <div class="row between">
    <div>
      <span class="label">File → Base64 data URI</span>
      <p class="hint" style="margin:0">Images, fonts, PDFs — handy for CSS, HTML and email templates. Max 5 MB.</p>
    </div>
    <label class="btn primary" for="b6File" style="cursor:pointer">Choose file</label>
    <input type="file" id="b6File" hidden>
  </div>
  <div id="b6FileBox" hidden class="stack">
    <div class="row" style="gap:16px;align-items:flex-start">
      <img id="b6Preview" alt="" style="max-width:160px;max-height:120px;border-radius:12px;border:1px solid var(--line)" hidden>
      <div class="status" id="b6FileInfo"></div>
    </div>
    <textarea class="area out sm" id="b6DataUri" readonly spellcheck="false" aria-label="Data URI"></textarea>
    <div class="row"><button class="btn" type="button" data-copy="#b6DataUri">Copy data URI</button><button class="btn" id="b6CopyRaw" type="button">Copy Base64 only</button></div>
  </div>
</div>
