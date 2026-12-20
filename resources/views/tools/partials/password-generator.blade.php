<div class="panel stack">
  <div class="pw-out">
    <output id="pwOut" aria-live="polite"></output>
    <button class="btn primary" id="pwNew" type="button" aria-label="Generate new password">↻ New</button>
    <button class="btn" type="button" data-copy="#pwOut">Copy</button>
  </div>
  <div>
    <div class="row between" style="margin-bottom:8px"><span class="label" style="margin:0">Strength</span><span class="count" id="pwStrength"></span></div>
    <div class="meter"><i id="pwMeter"></i></div>
    <p class="hint" id="pwCrack"></p>
  </div>
  <div>
    <div class="row between"><label class="label" for="pwLen">Length</label><b id="pwLenOut" style="font:500 18px var(--mono)">16</b></div>
    <input type="range" id="pwLen" min="6" max="64" value="16">
  </div>
  <div class="row" style="gap:18px">
    <label class="check"><input type="checkbox" id="pwUpper" checked> Uppercase A–Z</label>
    <label class="check"><input type="checkbox" id="pwLower" checked> Lowercase a–z</label>
    <label class="check"><input type="checkbox" id="pwDigits" checked> Numbers 0–9</label>
    <label class="check"><input type="checkbox" id="pwSymbols" checked> Symbols !#$%</label>
    <label class="check"><input type="checkbox" id="pwSimilar"> Exclude look-alikes (O 0 I l 1)</label>
  </div>
</div>

<div class="panel" style="margin-top:16px">
  <div class="row between" style="margin-bottom:12px">
    <span class="label" style="margin:0">5 more with the same settings</span>
    <button class="btn" id="pwBulk" type="button">Regenerate list</button>
  </div>
  <ul class="pw-list" id="pwList"></ul>
</div>
