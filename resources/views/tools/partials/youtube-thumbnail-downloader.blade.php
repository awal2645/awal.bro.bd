<div class="panel stack">
  <form class="row" id="ytForm" style="flex-wrap:nowrap">
    <label class="sr-only" for="ytUrl">YouTube video URL</label>
    <input class="field" id="ytUrl" type="url" inputmode="url" autocomplete="off" placeholder="https://www.youtube.com/watch?v=… or youtu.be/… or /shorts/…" style="flex:1">
    <button class="btn primary" type="submit">Get thumbnails</button>
  </form>
  <div class="status" id="ytStatus">Paste a YouTube video or Shorts link.</div>
</div>

<div class="yt-grid" id="ytGrid" hidden></div>
