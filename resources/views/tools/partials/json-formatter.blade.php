<div class="panel stack">
  <div class="row between">
    <div class="row">
      <button class="btn primary" id="jfBeautify" type="button">Beautify</button>
      <button class="btn" id="jfMinify" type="button">Minify</button>
      <div class="seg" id="jfIndent" role="group" aria-label="Indentation">
        <button type="button" data-value="2" class="is-on">2 spaces</button>
        <button type="button" data-value="4">4 spaces</button>
        <button type="button" data-value="tab">Tab</button>
      </div>
      <label class="check"><input type="checkbox" id="jfSort"> Sort keys</label>
    </div>
    <div class="row">
      <button class="btn" id="jfSample" type="button">Sample</button>
      <button class="btn" id="jfClear" type="button">Clear</button>
    </div>
  </div>
  <div class="split">
    <div>
      <label class="label" for="jfIn">Input JSON</label>
      <textarea class="area" id="jfIn" spellcheck="false" placeholder='{"paste": "your JSON here"}'></textarea>
    </div>
    <div>
      <div class="label"><span>Output</span></div>
      <textarea class="area out" id="jfOut" spellcheck="false" readonly aria-label="Formatted JSON"></textarea>
    </div>
  </div>
  <div class="row between">
    <div class="status" id="jfStatus">Paste JSON to validate it.</div>
    <div class="row">
      <button class="btn" type="button" data-copy="#jfOut">Copy output</button>
      <button class="btn" id="jfDownload" type="button">Download .json</button>
    </div>
  </div>
</div>
