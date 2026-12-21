<div class="panel stack">
  <form class="fb-form" id="fbForm" data-endpoint="{{ route('tools.fb-video.fetch') }}">
    <label class="sr-only" for="fbUrl">Facebook video link</label>
    <input class="field" id="fbUrl" type="url" inputmode="url" autocomplete="off" placeholder="Paste a Facebook video, Reel or fb.watch link…">
    <button class="btn ghost-paste" type="button" id="fbPaste">Paste</button>
    <button class="btn primary" type="submit" id="fbGo">Download</button>
  </form>
  <div class="status" id="fbStatus">Works with public videos, Reels, Watch and fb.watch / share links.</div>
</div>

<div class="panel fb-result" id="fbResult" hidden>
  <a class="fb-media" id="fbPreview" target="_blank" rel="noreferrer noopener" aria-label="Preview video in a new tab">
    <img id="fbThumb" alt="" referrerpolicy="no-referrer" decoding="async">
    <span class="fb-play" aria-hidden="true">▶</span>
    <span class="fb-dur" id="fbDur" hidden></span>
  </a>
  <div class="stack fb-info">
    <div>
      <span class="label">Video</span>
      <p class="fb-title" id="fbTitle"></p>
    </div>
    <div class="fb-formats" id="fbFormats"></div>
    <p class="hint">Phone: if the video opens instead of downloading, tap ⋮ / Share → <b>Download</b> or <b>Save to Files</b>.</p>
  </div>
</div>

<p class="fb-legal">Only download videos you own or have permission to save. This tool does not host or store any videos — links come directly from Facebook’s servers. Not affiliated with Meta.</p>
