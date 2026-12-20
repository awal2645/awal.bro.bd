@php($cal = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>')
<div class="ag-wrap">
  <form class="panel ag-form" id="agForm" novalidate>
    <fieldset class="ag-date">
      <legend class="label">Date of birth · জন্ম তারিখ</legend>
      <div class="ag-pick">
        <select class="field" id="agDobD" aria-label="Birth day"></select>
        <select class="field" id="agDobM" aria-label="Birth month"></select>
        <input class="field" id="agDobY" type="text" inputmode="numeric" maxlength="4" placeholder="Year" aria-label="Birth year" autocomplete="bday-year">
        <button class="ag-cal" type="button" data-for="Dob" aria-label="Choose birth date from calendar">{!! $cal !!}</button>
        <input class="ag-native" type="date" id="agDobNative" tabindex="-1" aria-hidden="true">
      </div>
    </fieldset>

    <fieldset class="ag-date">
      <legend class="label">Age at the date of · যে তারিখে বয়স</legend>
      <div class="ag-pick">
        <select class="field" id="agOnD" aria-label="Day"></select>
        <select class="field" id="agOnM" aria-label="Month"></select>
        <input class="field" id="agOnY" type="text" inputmode="numeric" maxlength="4" placeholder="Year" aria-label="Year">
        <button class="ag-cal" type="button" data-for="On" aria-label="Choose date from calendar">{!! $cal !!}</button>
        <input class="ag-native" type="date" id="agOnNative" tabindex="-1" aria-hidden="true">
      </div>
      <button class="ag-today" type="button" id="agToday">Use today’s date</button>
    </fieldset>

    <div class="status err" id="agStatus" hidden></div>

    <div class="ag-actions">
      <button class="btn primary ag-go" type="submit">Calculate age <span aria-hidden="true">→</span></button>
      <button class="btn" type="button" id="agReset">Reset</button>
    </div>
  </form>

  <div class="ag-results" id="agResults" aria-live="polite">
    <div class="panel ag-empty" id="agEmpty">
      <span class="ag-empty-icon" aria-hidden="true">🎂</span>
      <b>Enter your date of birth</b>
      <p class="hint">Then press <em>Calculate age</em> to see your exact age in years, months, days, weeks, hours, minutes and seconds.</p>
    </div>

    <div class="stack" id="agOut" hidden>
      <div class="panel">
        <div class="row between" style="margin-bottom:14px">
          <span class="label" style="margin:0">Your age · আপনার বয়স</span>
          <button class="copy" type="button" data-copy="#agCopyText">COPY</button>
        </div>
        <div class="age-big">
          <div><b id="agY">0</b><span>Years · বছর</span></div>
          <div><b id="agM">0</b><span>Months · মাস</span></div>
          <div><b id="agD">0</b><span>Days · দিন</span></div>
        </div>
        <p class="ag-bn" id="agBn"></p>
        <output id="agCopyText" hidden></output>

        <span class="label" style="margin:20px 0 8px">Or exactly</span>
        <ul class="ag-alt">
          <li><span>Months</span><b id="agAltM"></b></li>
          <li><span>Weeks</span><b id="agAltW"></b></li>
          <li><span>Days</span><b id="agAltD"></b></li>
          <li><span>Hours</span><b id="agAltH"></b></li>
          <li><span>Minutes</span><b id="agAltMin"></b></li>
          <li><span>Seconds</span><b id="agAltS"></b></li>
        </ul>
      </div>

      <div class="ag-cards">
        <div class="panel stack">
          <span class="label" style="margin:0">Next birthday</span>
          <div class="age-line" id="agNext"></div>
          <div class="meter"><i id="agNextBar"></i></div>
          <div class="count" id="agNextSub"></div>
        </div>
        <div class="panel stack">
          <span class="label" style="margin:0">You were born on</span>
          <div class="age-line" id="agBorn"></div>
          <div class="count bn-area" id="agBornBn"></div>
        </div>
      </div>
    </div>
  </div>
</div>
