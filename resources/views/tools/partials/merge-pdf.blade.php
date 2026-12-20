<div class="stack">
  <label class="drop" id="pdfDrop" for="pdfFiles">
    <input type="file" id="pdfFiles" accept="application/pdf,.pdf" multiple hidden>
    <span class="drop-icon" aria-hidden="true">PDF</span>
    <b>Drop PDF files here or click to choose</b>
    <span class="hint">Add as many as you need · reorder before merging · nothing is uploaded</span>
  </label>
  <ul class="file-list" id="pdfList"></ul>
  <div class="row between">
    <div class="status" id="pdfStatus">Add at least two PDF files.</div>
    <div class="row">
      <button class="btn" id="pdfClear" type="button">Clear</button>
      <button class="btn primary" id="pdfMerge" type="button" disabled>Merge PDF</button>
    </div>
  </div>
</div>
