<div class="split qr-split">
  <div class="panel stack">
    <div class="seg qr-types" id="qrType" role="group" aria-label="QR code type">
      <button type="button" data-value="url" class="is-on">URL</button>
      <button type="button" data-value="text">Text</button>
      <button type="button" data-value="wifi">WiFi</button>
      <button type="button" data-value="whatsapp">WhatsApp</button>
      <button type="button" data-value="email">Email</button>
      <button type="button" data-value="phone">Phone</button>
      <button type="button" data-value="sms">SMS</button>
      <button type="button" data-value="vcard">Contact</button>
    </div>

    <div class="qr-fields" data-for="url"><label class="label" for="qrUrl">Website URL</label><input class="field" id="qrUrl" type="url" value="https://awal.bro.bd/tools"></div>
    <div class="qr-fields" data-for="text" hidden><label class="label" for="qrText">Text</label><textarea class="area sm" id="qrText" style="font-family:inherit">Hello from Rajshahi!</textarea></div>
    <div class="qr-fields stack" data-for="wifi" hidden>
      <div><label class="label" for="qrSsid">Network name (SSID)</label><input class="field" id="qrSsid" placeholder="MyHomeWiFi"></div>
      <div><label class="label" for="qrPass">Password</label><input class="field" id="qrPass" placeholder="password"></div>
      <div class="row"><select class="field" id="qrEnc" style="width:auto"><option value="WPA">WPA / WPA2 / WPA3</option><option value="WEP">WEP</option><option value="nopass">No password</option></select><label class="check"><input type="checkbox" id="qrHidden"> Hidden network</label></div>
    </div>
    <div class="qr-fields stack" data-for="whatsapp" hidden>
      <div><label class="label" for="qrWaNum">Phone number with country code</label><input class="field" id="qrWaNum" inputmode="tel" placeholder="8801XXXXXXXXX"></div>
      <div><label class="label" for="qrWaMsg">Pre-filled message (optional)</label><input class="field" id="qrWaMsg" placeholder="Hi! I saw your website…"></div>
    </div>
    <div class="qr-fields stack" data-for="email" hidden>
      <div><label class="label" for="qrMailTo">Email address</label><input class="field" id="qrMailTo" type="email" placeholder="name@example.com"></div>
      <div><label class="label" for="qrMailSub">Subject</label><input class="field" id="qrMailSub"></div>
      <div><label class="label" for="qrMailBody">Message</label><textarea class="area sm" id="qrMailBody" style="font-family:inherit;min-height:80px"></textarea></div>
    </div>
    <div class="qr-fields" data-for="phone" hidden><label class="label" for="qrTel">Phone number</label><input class="field" id="qrTel" inputmode="tel" placeholder="+8801XXXXXXXXX"></div>
    <div class="qr-fields stack" data-for="sms" hidden>
      <div><label class="label" for="qrSmsNum">Phone number</label><input class="field" id="qrSmsNum" inputmode="tel" placeholder="+8801XXXXXXXXX"></div>
      <div><label class="label" for="qrSmsMsg">Message</label><input class="field" id="qrSmsMsg"></div>
    </div>
    <div class="qr-fields stack" data-for="vcard" hidden>
      <div class="split" style="gap:12px">
        <div><label class="label" for="qrVcName">Full name</label><input class="field" id="qrVcName" placeholder="Md Abdul Awal"></div>
        <div><label class="label" for="qrVcOrg">Company</label><input class="field" id="qrVcOrg"></div>
        <div><label class="label" for="qrVcTel">Phone</label><input class="field" id="qrVcTel" inputmode="tel"></div>
        <div><label class="label" for="qrVcMail">Email</label><input class="field" id="qrVcMail" type="email"></div>
        <div><label class="label" for="qrVcTitle">Job title</label><input class="field" id="qrVcTitle"></div>
        <div><label class="label" for="qrVcWeb">Website</label><input class="field" id="qrVcWeb" type="url"></div>
      </div>
      <div><label class="label" for="qrVcAdr">Address</label><input class="field" id="qrVcAdr" placeholder="Rajshahi, Bangladesh"></div>
    </div>

    <div class="row" style="gap:18px;align-items:flex-end;border-top:1px solid var(--line);padding-top:16px">
      <label><span class="label">Colour</span><input type="color" id="qrFg" value="#0a0c10" class="swatch"></label>
      <label><span class="label">Background</span><input type="color" id="qrBg" value="#ffffff" class="swatch"></label>
      <label><span class="label">Size: <b id="qrSizeOut">512</b>px</span><input type="range" id="qrSize" min="128" max="2048" step="64" value="512" style="width:170px"></label>
      <label><span class="label">Error correction</span>
        <select class="field" id="qrEcl" style="width:auto"><option value="L">L · 7%</option><option value="M" selected>M · 15%</option><option value="Q">Q · 25%</option><option value="H">H · 30%</option></select>
      </label>
    </div>
  </div>

  <div class="panel stack qr-preview">
    <div class="qr-canvas-wrap"><canvas id="qrCanvas" width="512" height="512" aria-label="QR code preview"></canvas></div>
    <div class="status" id="qrStatus"></div>
    <div class="row">
      <button class="btn primary" id="qrPng" type="button">Download PNG</button>
      <button class="btn" id="qrSvg" type="button">Download SVG</button>
      <button class="btn" id="qrCopyData" type="button">Copy QR content</button>
    </div>
  </div>
</div>
