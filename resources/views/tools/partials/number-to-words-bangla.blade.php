<div class="panel stack">
  <div>
    <label class="label" for="nwIn">Amount / number (English or Bangla digits)</label>
    <input class="field" id="nwIn" inputmode="decimal" autocomplete="off" placeholder="e.g. 125050.75 or ১২৫০৫০" style="font-size:24px;letter-spacing:-.02em">
    <p class="hint" id="nwGrouped">&nbsp;</p>
  </div>
  <div class="row between">
    <div class="row">
      <div class="seg" id="nwSystem" role="group" aria-label="Number system">
        <button type="button" data-value="bd" class="is-on">Lakh / Crore</button>
        <button type="button" data-value="intl">Million / Billion</button>
      </div>
      <div class="seg" id="nwCase" role="group" aria-label="Letter case">
        <button type="button" data-value="title" class="is-on">Title Case</button>
        <button type="button" data-value="upper">UPPER</button>
        <button type="button" data-value="lower">lower</button>
      </div>
    </div>
    <label class="check"><input type="checkbox" id="nwTaka" checked> Taka &amp; Poisha (cheque format)</label>
  </div>
  <div class="result">
    <div class="label"><span>English words</span><button class="copy" type="button" data-copy="#nwEn">COPY</button></div>
    <output id="nwEn"></output>
  </div>
  <div class="result">
    <div class="label"><span>বাংলায় (Bangla words)</span><button class="copy" type="button" data-copy="#nwBn">COPY</button></div>
    <output class="bn" id="nwBn"></output>
  </div>
  <div class="result">
    <div class="label"><span>বাংলা সংখ্যা (Bangla digits)</span><button class="copy" type="button" data-copy="#nwDigits">COPY</button></div>
    <output class="bn" id="nwDigits"></output>
  </div>
  <div class="status" id="nwStatus" hidden></div>
</div>
