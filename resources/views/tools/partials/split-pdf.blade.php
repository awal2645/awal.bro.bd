<div class="stack">
  <label class="drop" id="spDrop" for="spFile">
    <input type="file" id="spFile" accept="application/pdf,.pdf" hidden>
    <span class="drop-icon" aria-hidden="true">✂</span>
    <b id="spDropTitle">Drop a PDF here or click to choose</b>
    <span class="hint" id="spDropHint">One file · nothing is uploaded</span>
  </label>

  <div class="panel stack" id="spOptions" hidden>
    <div class="seg" id="spMode" role="group" aria-label="Split mode">
      <button type="button" data-value="extract" class="is-on">Extract pages into one PDF</button>
      <button type="button" data-value="ranges">Each range → separate PDF</button>
      <button type="button" data-value="every">Every page → separate PDF</button>
    </div>
    <div id="spRangeWrap">
      <label class="label" for="spRange">Pages (e.g. 1-3, 5, 8-10 · or “odd” / “even”)</label>
      <input class="field" id="spRange" autocomplete="off" placeholder="1-3, 5">
      <p class="hint" id="spPreview">&nbsp;</p>
    </div>
    <div class="row between">
      <div class="status" id="spStatus"></div>
      <button class="btn primary" id="spGo" type="button">Split PDF</button>
    </div>
  </div>
</div>
