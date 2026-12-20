<div class="stack">
  <label class="drop" id="vmDrop" for="vmFile">
    <input type="file" id="vmFile" accept="video/*,audio/*" hidden>
    <span class="drop-icon" aria-hidden="true">♪</span>
    <b id="vmDropTitle">Drop a video or audio file here, or click to choose</b>
    <span class="hint" id="vmDropHint">MP4, WebM, MOV, M4A, WAV… · your own files only · nothing is uploaded</span>
  </label>

  <div class="panel stack" id="vmOptions" hidden>
    <div class="row" style="gap:22px;align-items:flex-end">
      <label><span class="label">MP3 quality</span>
        <select class="field" id="vmBitrate" style="width:auto">
          <option value="96">96 kbps · smallest (voice)</option>
          <option value="128">128 kbps · standard</option>
          <option value="192" selected>192 kbps · high</option>
          <option value="320">320 kbps · best</option>
        </select>
      </label>
      <label><span class="label">Channels</span>
        <select class="field" id="vmChannels" style="width:auto"><option value="2" selected>Stereo</option><option value="1">Mono (half the size)</option></select>
      </label>
      <label><span class="label">Start (seconds)</span><input class="field num" id="vmStart" type="number" min="0" step="0.1" value="0"></label>
      <label><span class="label">End (seconds)</span><input class="field num" id="vmEnd" type="number" min="0" step="0.1"></label>
    </div>
    <div>
      <div class="meter"><i id="vmBar"></i></div>
    </div>
    <div class="row between">
      <div class="status" id="vmStatus"></div>
      <button class="btn primary" id="vmGo" type="button">Convert to MP3</button>
    </div>
    <div id="vmResult" class="row" hidden style="gap:14px">
      <audio id="vmAudio" controls style="flex:1;min-width:240px"></audio>
      <button class="btn primary" id="vmDownload" type="button">Download MP3</button>
    </div>
  </div>
</div>
