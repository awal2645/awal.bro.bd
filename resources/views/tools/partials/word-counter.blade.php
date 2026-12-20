<div class="stack">
  <div class="stats">
    <div class="stat"><b id="wcWords">0</b><span>Words</span></div>
    <div class="stat"><b id="wcChars">0</b><span>Characters</span></div>
    <div class="stat"><b id="wcNoSpace">0</b><span>Chars no spaces</span></div>
    <div class="stat"><b id="wcSentences">0</b><span>Sentences</span></div>
    <div class="stat"><b id="wcParas">0</b><span>Paragraphs</span></div>
    <div class="stat"><b id="wcRead">0s</b><span>Reading time</span></div>
    <div class="stat"><b id="wcSpeak">0s</b><span>Speaking time</span></div>
    <div class="stat"><b id="wcAvg">0</b><span>Avg word length</span></div>
  </div>
  <div class="panel stack">
    <div class="row between">
      <label class="label" for="wcIn" style="margin:0">Your text — English, বাংলা or mixed</label>
      <div class="row"><button class="btn" type="button" data-copy="#wcIn">Copy text</button><button class="btn" id="wcClear" type="button">Clear</button></div>
    </div>
    <textarea class="area" id="wcIn" style="font-family:'Inter Tight','Hind Siliguri',sans-serif;font-size:16px;min-height:280px" placeholder="Start typing or paste your text…"></textarea>
  </div>
  <div class="split">
    <div class="panel">
      <span class="label">Top keywords</span>
      <ul class="kw" id="wcKeywords"><li>Type something to see keyword density</li></ul>
    </div>
    <div class="panel">
      <span class="label">Fits within common limits?</span>
      <ul class="kw" id="wcLimits"></ul>
    </div>
  </div>
</div>
