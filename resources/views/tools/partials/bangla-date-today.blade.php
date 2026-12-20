<div class="stack">
  <div class="panel bd-today">
    <div class="row between">
      <span class="label" style="margin:0">আজ · Today in Bangladesh</span>
      <button class="copy" type="button" data-copy="#bdTodayText">COPY</button>
    </div>
    <div class="bd-big" id="bdTodayBn">—</div>
    <div class="bd-meta">
      <span id="bdTodayWeek">—</span>
      <span id="bdTodaySeason">—</span>
      <span id="bdTodayEn">—</span>
      <span id="bdTodayHijri">—</span>
    </div>
    <output id="bdTodayText" hidden></output>
  </div>

  <div class="split">
    <div class="panel stack">
      <span class="label" style="margin:0">English → Bangla date</span>
      <input class="field" type="date" id="bdEnInput" aria-label="English date">
      <div class="result">
        <span class="label">বাংলা তারিখ <button class="copy" type="button" data-copy="#bdEnOut">COPY</button></span>
        <output class="bn" id="bdEnOut">—</output>
      </div>
      <div class="count" id="bdEnExtra"></div>
    </div>

    <div class="panel stack">
      <span class="label" style="margin:0">Bangla → English date</span>
      <div class="row" style="flex-wrap:nowrap">
        <select class="field bn-area" id="bdDay" aria-label="Bangla day" style="width:90px"></select>
        <select class="field bn-area" id="bdMonth" aria-label="Bangla month"></select>
        <input class="field num" type="text" inputmode="numeric" maxlength="4" id="bdYear" aria-label="Bangla year (বঙ্গাব্দ)">
      </div>
      <div class="result">
        <span class="label">English date <button class="copy" type="button" data-copy="#bdBnOut">COPY</button></span>
        <output id="bdBnOut">—</output>
      </div>
      <div class="count" id="bdBnExtra"></div>
    </div>
  </div>

  <div class="panel">
    <div class="row between" style="margin-bottom:14px">
      <span class="label" style="margin:0" id="bdCalTitle">বাংলা ক্যালেন্ডার</span>
      <div class="row">
        <button class="btn" type="button" id="bdPrev" aria-label="Previous Bangla month">←</button>
        <button class="btn" type="button" id="bdNow">এই মাস</button>
        <button class="btn" type="button" id="bdNext" aria-label="Next Bangla month">→</button>
      </div>
    </div>
    <div class="bd-cal" id="bdCal" role="grid"></div>
  </div>
</div>
