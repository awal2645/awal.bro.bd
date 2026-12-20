@php($mode = $tool['mode'])
<div class="stack" id="imgTool" data-mode="{{ $mode }}">
  <label class="drop" id="imgDrop" for="imgFiles">
    <input type="file" id="imgFiles" accept="image/*" multiple hidden>
    <span class="drop-icon" aria-hidden="true">{{ $tool['glyph'] }}</span>
    <b>Drop images here or click to choose</b>
    <span class="hint">JPG, PNG, WebP, GIF, BMP · multiple files · nothing is uploaded</span>
  </label>

  <div class="panel row" style="gap:22px;align-items:flex-end">
    @if ($mode === 'resize')
      <div class="seg" id="imgResizeBy" role="group" aria-label="Resize by">
        <button type="button" data-value="px" class="is-on">Pixels</button>
        <button type="button" data-value="pct">Percentage</button>
      </div>
      <div class="row" id="imgPx">
        <label><span class="label">Width (px)</span><input class="field num" id="imgW" type="number" min="1" placeholder="auto"></label>
        <label><span class="label">Height (px)</span><input class="field num" id="imgH" type="number" min="1" placeholder="auto"></label>
        <label class="check" style="margin-top:22px"><input type="checkbox" id="imgLock" checked> Lock aspect ratio</label>
      </div>
      <label id="imgPctWrap" hidden><span class="label">Scale: <b id="imgPctOut">50</b>%</span><input id="imgPct" type="range" min="5" max="200" value="50" style="width:220px"></label>
    @endif

    <label>
      <span class="label">Output format</span>
      <select class="field" id="imgFormat" style="width:auto;min-width:170px">
        @if ($mode === 'convert')
          <option value="image/jpeg">JPG</option>
          <option value="image/png">PNG</option>
          <option value="image/webp" selected>WebP</option>
        @else
          <option value="same">Same as original</option>
          <option value="image/jpeg">JPG</option>
          <option value="image/webp" @selected($mode === 'compress')>WebP (smallest)</option>
          <option value="image/png">PNG</option>
        @endif
      </select>
    </label>

    <label id="imgQualityWrap"><span class="label">Quality: <b id="imgQualityOut">{{ $mode === 'compress' ? 75 : 90 }}</b></span><input id="imgQuality" type="range" min="10" max="100" value="{{ $mode === 'compress' ? 75 : 90 }}" style="width:200px"></label>

    @if ($mode === 'compress')
      <label><span class="label">Max width (optional)</span><input class="field num" id="imgMaxW" type="number" min="1" placeholder="e.g. 1920"></label>
    @endif

    <label id="imgBgWrap"><span class="label">JPG background</span><input id="imgBg" type="color" value="#ffffff" class="swatch"></label>
  </div>

  <div class="row between" id="imgSummary" hidden>
    <div class="status ok" id="imgTotals"></div>
    <div class="row">
      <button class="btn" id="imgClear" type="button">Clear</button>
      <button class="btn primary" id="imgZip" type="button">Download all (ZIP)</button>
    </div>
  </div>
  <ul class="img-list" id="imgList"></ul>
</div>
