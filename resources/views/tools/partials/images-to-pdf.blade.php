<div class="stack">
  <label class="drop" id="ipDrop" for="ipFiles">
    <input type="file" id="ipFiles" accept="image/*" multiple hidden>
    <span class="drop-icon" aria-hidden="true">⎙</span>
    <b>Drop images here or click to choose</b>
    <span class="hint">JPG, PNG, WebP, GIF · photos or scans · nothing is uploaded</span>
  </label>

  <div class="panel row" style="gap:22px;align-items:flex-end">
    <label><span class="label">Page size</span>
      <select class="field" id="ipSize" style="width:auto">
        <option value="a4" selected>A4 (210 × 297 mm)</option>
        <option value="letter">US Letter</option>
        <option value="legal">Legal</option>
        <option value="fit">Fit to image</option>
      </select>
    </label>
    <label><span class="label">Orientation</span>
      <select class="field" id="ipOrient" style="width:auto">
        <option value="auto" selected>Auto (match image)</option>
        <option value="portrait">Portrait</option>
        <option value="landscape">Landscape</option>
      </select>
    </label>
    <label><span class="label">Margin</span>
      <select class="field" id="ipMargin" style="width:auto">
        <option value="0">None</option>
        <option value="20" selected>Small</option>
        <option value="48">Large</option>
      </select>
    </label>
  </div>

  <ul class="file-list" id="ipList"></ul>
  <div class="row between">
    <div class="status" id="ipStatus">Add one or more images.</div>
    <div class="row">
      <button class="btn" id="ipClear" type="button">Clear</button>
      <button class="btn primary" id="ipGo" type="button" disabled>Create PDF</button>
    </div>
  </div>
</div>
