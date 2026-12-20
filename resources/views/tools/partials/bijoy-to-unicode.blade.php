<div class="panel stack">
  <div class="row between">
    <div class="seg" id="bjDir" role="group" aria-label="Conversion direction">
      <button type="button" data-value="b2u" class="is-on">Bijoy → Unicode</button>
      <button type="button" data-value="u2b">Unicode → Bijoy</button>
    </div>
    <div class="row">
      <button class="btn" id="bjSwap" type="button">⇅ Swap</button>
      <button class="btn" id="bjClear" type="button">Clear</button>
    </div>
  </div>
  <div class="split">
    <div>
      <div class="row between"><label class="label" for="bjIn" id="bjInLabel">Bijoy / SutonnyMJ text</label><span class="count" id="bjInCount">0</span></div>
      <textarea class="area" id="bjIn" spellcheck="false" style="font-size:16px">Avgvi †mvbvi evsjv, Avwg †Zvgvq fvjevwm|</textarea>
    </div>
    <div>
      <div class="row between"><span class="label" id="bjOutLabel">Unicode Bangla</span><span class="count" id="bjOutCount">0</span></div>
      <textarea class="area out bn-area" id="bjOut" spellcheck="false" readonly aria-label="Converted text"></textarea>
    </div>
  </div>
  <div class="row between">
    <p class="hint" id="bjHint" style="margin:0">Unicode text works everywhere — Facebook, Gmail, Word, websites and Google search.</p>
    <button class="btn primary" type="button" data-copy="#bjOut">Copy result</button>
  </div>
</div>
