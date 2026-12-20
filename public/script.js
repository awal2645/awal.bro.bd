(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer:fine)').matches;
  const root = document.documentElement;

  // ---------- Theme ----------
  const savedTheme = localStorage.getItem('awal-theme');
  root.dataset.theme = savedTheme || 'dark';
  $('#themeToggle')?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('awal-theme', root.dataset.theme);
    if (window.__webglTheme) window.__webglTheme(root.dataset.theme);
  });

  // ---------- Loader ----------
  // Progress follows real readiness (DOM, fonts, hero video) and never waits more than 3.5s.
  const loader = $('#loader'), loaderCount = $('#loaderCount'), loaderBar = $('#loaderBar'), loaderStatus = $('#loaderStatus');
  const heroVideoWrap = $('.hero-video'), heroVideo = heroVideoWrap?.querySelector('video');
  if (heroVideo) {
    const showVideo = () => heroVideoWrap.classList.add('is-playing');
    if (heroVideo.readyState >= 3) showVideo(); else heroVideo.addEventListener('canplay', showVideo, { once: true });
    heroVideo.play?.().catch(() => {});
  }
  function revealHero() {
    document.body.classList.add('ready');
    $$('.hero .reveal').forEach((el, i) => setTimeout(() => el.classList.add('in'), 120 + i * 100));
    if (typeof heroEntrance === 'function') heroEntrance();
  }
  if (!reduced && loader) {
    const labels = ['LOADING', 'FONTS', 'MEDIA', 'READY'];
    const steps = { dom: false, fonts: false, media: false };
    const mark = (k) => { steps[k] = true; };
    mark('dom');
    (document.fonts?.ready || Promise.resolve()).then(() => mark('fonts'));
    if (!heroVideo || heroVideo.readyState >= 2) mark('media');
    else { heroVideo.addEventListener('loadeddata', () => mark('media'), { once: true }); heroVideo.addEventListener('error', () => mark('media'), { once: true }); }
    const start = performance.now(); let shown = 0, finished = false;
    const tick = (now) => {
      const done = Object.values(steps).filter(Boolean).length;
      const timedOut = now - start > 3500;
      const target = (done === 3 || timedOut) ? 100 : Math.min(92, done * 30 + (now - start) / 60);
      shown += (target - shown) * 0.12;
      if (target === 100 && shown > 99.4) shown = 100;
      const n = Math.round(shown);
      loaderCount.textContent = String(n).padStart(2, '0');
      loaderBar.style.width = n + '%';
      loaderStatus.textContent = labels[n >= 100 ? 3 : done >= 2 ? 2 : done >= 1 ? 1 : 0];
      if (n >= 100 && !finished) {
        finished = true;
        setTimeout(() => { loader.classList.add('is-done'); revealHero(); setTimeout(() => loader.remove(), 1000); }, 250);
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    // Hidden tabs pause animation frames: finish anyway so the page never stays covered.
    setTimeout(() => { if (!finished) { finished = true; loader.classList.add('is-done'); revealHero(); } }, 6000);
  } else {
    loader?.remove();
    $$('.hero .reveal').forEach(el => el.classList.add('in'));
  }

  // ---------- Menu ----------
  const menuToggle = $('#menuToggle'), mobileMenu = $('#mobileMenu');
  const setMenu = (open) => {
    mobileMenu?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuToggle?.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('is-open')));
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  // ---------- Reveal ----------
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
  }), { threshold: .13 });
  $$('.reveal,.reveal-split').forEach(el => { if (!el.closest('.hero')) revealObserver.observe(el); });

  // ---------- Cursor + trail ----------
  if (finePointer && !reduced) {
    const cursor = $('#cursor'), ring = $('#cursorRing');
    document.body.classList.add('has-cursor');
    let mx = -100, my = -100, cx = -100, cy = -100, rx = -100, ry = -100;
    let lastTrail = 0;
    addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      if (performance.now() - lastTrail > 24) { createTrail(mx, my); lastTrail = performance.now(); }
    });
    const animateCursor = () => {
      cx += (mx - cx) * .26; cy += (my - cy) * .26;
      rx += (mx - rx) * .10; ry += (my - ry) * .10;
      cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px';
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
    $$('.cursor-target').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('is-active'); ring.classList.add('is-active'); cursor.querySelector('span').textContent = el.dataset.cursor || 'VIEW'; });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('is-active'); ring.classList.remove('is-active'); });
    });
    function createTrail(x, y) {
      const d = document.createElement('i'); d.className = 'trail-dot'; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.appendChild(d);
      d.animate([{ transform:'translate(-50%,-50%) scale(1)', opacity:.58 },{ transform:`translate(${(Math.random()-.5)*22}px,${(Math.random()-.5)*22}px) scale(0)`, opacity:0 }],{ duration:520,easing:'ease-out' }).onfinish = () => d.remove();
    }
  }

  // ---------- Magnetic ----------
  if (finePointer && !reduced) $$('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width/2, y = e.clientY - r.top - r.height/2;
      el.style.transform = `translate3d(${x*.13}px,${y*.17}px,0)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = 'translate3d(0,0,0)');
  });

  // ---------- Global THREE background ----------
  function initBackgroundWebGL(){
    const canvas = $('#webgl-bg');
    if (!canvas || !window.THREE || reduced) return;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true, powerPreference:'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, .1, 100);
    camera.position.z = 9;

    const group = new THREE.Group(); scene.add(group);
    const geo = new THREE.BufferGeometry();
    const count = innerWidth < 800 ? 520 : 1100;
    const positions = new Float32Array(count * 3);
    for(let i=0;i<count;i++){
      const r = 12 * Math.pow(Math.random(), .65), a = Math.random()*Math.PI*2, b = Math.acos(2*Math.random()-1);
      positions[i*3] = r * Math.sin(b) * Math.cos(a);
      positions[i*3+1] = r * Math.sin(b) * Math.sin(a);
      positions[i*3+2] = r * Math.cos(b) - 4;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions,3));
    const mat = new THREE.PointsMaterial({ color:0x53e8ff, size:.025, transparent:true, opacity:.46, depthWrite:false, blending:THREE.AdditiveBlending });
    const points = new THREE.Points(geo,mat); group.add(points);

    const rings = new THREE.Group(); group.add(rings);
    for(let i=0;i<4;i++){
      const g = new THREE.TorusGeometry(2.2+i*.8,.006,6,170);
      const m = new THREE.MeshBasicMaterial({ color:i%2?0x9c63ff:0x53e8ff,transparent:true,opacity:.12 });
      const torus = new THREE.Mesh(g,m); torus.rotation.set(Math.random()*1.5,Math.random()*1.5,Math.random()*1.5); rings.add(torus);
    }
    const coreGeo = new THREE.IcosahedronGeometry(1.8,2);
    const coreMat = new THREE.MeshBasicMaterial({ color:0x9c63ff,wireframe:true,transparent:true,opacity:.055 });
    const core = new THREE.Mesh(coreGeo,coreMat); group.add(core);

    let mouseX=0,mouseY=0,scrollP=0;
    addEventListener('pointermove',e=>{mouseX=(e.clientX/innerWidth-.5);mouseY=(e.clientY/innerHeight-.5)});
    addEventListener('scroll',()=>{const d=document.documentElement.scrollHeight-innerHeight;scrollP=d?scrollY/d:0},{passive:true});
    function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()} addEventListener('resize',resize);resize();
    window.__webglTheme = theme => {
      if(theme==='light'){mat.color.set(0x247ca3);mat.opacity=.20;coreMat.color.set(0x6d43e8);coreMat.opacity=.04;rings.children.forEach((r,i)=>{r.material.color.set(i%2?0x6d43e8:0x247ca3);r.material.opacity=.08})}
      else{mat.color.set(0x53e8ff);mat.opacity=.46;coreMat.color.set(0x9c63ff);coreMat.opacity=.055;rings.children.forEach((r,i)=>{r.material.color.set(i%2?0x9c63ff:0x53e8ff);r.material.opacity=.12})}
    };
    window.__webglTheme(root.dataset.theme);
    const clock = new THREE.Clock();
    (function frame(){
      const t=clock.getElapsedTime();
      group.rotation.y += ((mouseX*.18 + scrollP*.85)-group.rotation.y)*.015;
      group.rotation.x += ((mouseY*.12 - scrollP*.18)-group.rotation.x)*.015;
      points.rotation.z=t*.018; rings.rotation.y=-t*.05; rings.rotation.x=t*.025; core.rotation.y=t*.06; core.rotation.x=-t*.035;
      camera.position.z=9-scrollP*1.2;
      renderer.render(scene,camera); requestAnimationFrame(frame);
    })();
  }

  // ---------- Portrait shader / liquid distortion ----------
  function initPortraitWebGL(){
    const canvas = $('#portraitCanvas');
    if(!canvas || !window.THREE || reduced) return;
    const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,premultipliedAlpha:true});
    $('#portraitStage')?.classList.add('has-webgl');
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1,1,1,-1,0,10); camera.position.z=1;
    const texture = new THREE.TextureLoader().load('assets/awal-hero.png'); texture.colorSpace=THREE.SRGBColorSpace;
    const uniforms={uTexture:{value:texture},uTime:{value:0},uMouse:{value:new THREE.Vector2(.5,.5)},uStrength:{value:.0}};
    const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms,vertexShader:`
      varying vec2 vUv; uniform float uTime; uniform vec2 uMouse; uniform float uStrength;
      void main(){vUv=uv; vec3 p=position; float d=distance(uv,uMouse); p.z += sin((uv.y*10.0)+(uTime*1.4))*0.045*(1.0-smoothstep(0.0,.65,d))*uStrength; p.x += sin((uv.y*7.0)+(uTime*.8))*.018*uStrength; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,
      fragmentShader:`
      uniform sampler2D uTexture; uniform float uTime; uniform vec2 uMouse; uniform float uStrength; varying vec2 vUv;
      void main(){vec2 uv=vUv; float d=distance(uv,uMouse); float wave=sin(uv.y*18.0+uTime*2.0)*.008*uStrength*(1.0-smoothstep(0.0,.8,d)); uv.x += wave; uv.y += sin(uv.x*14.0-uTime*1.4)*.004*uStrength; vec4 c=texture2D(uTexture,uv); float glow=(1.0-smoothstep(.0,.45,d))*.06*uStrength; c.rgb += vec3(.2,.55,1.0)*glow; gl_FragColor=c;}`
    });
    const geo=new THREE.PlaneGeometry(1.78,2.0,44,44); const mesh=new THREE.Mesh(geo,mat); scene.add(mesh);
    const wrap=$('#portraitStage'); let target=.16;
    function resize(){const r=wrap.getBoundingClientRect();renderer.setSize(r.width,r.height,false)} addEventListener('resize',resize);resize();
    wrap.addEventListener('pointermove',e=>{const r=wrap.getBoundingClientRect();uniforms.uMouse.value.set((e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height);target=.95});
    wrap.addEventListener('pointerleave',()=>target=.16);
    const clock=new THREE.Clock();(function frame(){uniforms.uTime.value=clock.getElapsedTime();uniforms.uStrength.value+=(target-uniforms.uStrength.value)*.055;renderer.render(scene,camera);requestAnimationFrame(frame)})();
  }

  // ---------- GSAP motion ----------
  function initGSAP(){
    if(!window.gsap || !window.ScrollTrigger || reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.to('.row-1 > span',{x:'-8vw',ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.row-2 > span',{x:'10vw',ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.row-3 > span',{x:'-5vw',ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.track-left',{xPercent:-24,ease:'none',scrollTrigger:{trigger:'.marquee-wrap',start:'top bottom',end:'bottom top',scrub:1}});
    gsap.fromTo('.track-right',{xPercent:-20},{xPercent:4,ease:'none',scrollTrigger:{trigger:'.marquee-wrap',start:'top bottom',end:'bottom top',scrub:1}});
    $$('.stack-pill').forEach((p,i)=>gsap.from(p,{y:50+(i%3)*18,rotate:(i%2?2:-2),opacity:0,duration:.7,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 92%'}}));
    gsap.to('.about-photo img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.about-photo',start:'top bottom',end:'bottom top',scrub:true}});
  }

  function heroEntrance(){
    if(!window.gsap || reduced) return;
    gsap.from('.hero-row > span',{yPercent:115,stagger:.08,duration:1.2,ease:'power4.out'});
  }

  // ---------- Horizontal projects ----------
  const shell=$('#projectShell'), track=$('#projectTrack'), projectProgress=$('#projectProgress'), topbar=$('#topbar'), scrollProgress=$('#scrollProgress');
  let ticking=false;
  function updateScroll(){
    const d=document.documentElement.scrollHeight-innerHeight, p=d?scrollY/d:0; scrollProgress.style.height=(p*100)+'%'; topbar.classList.toggle('scrolled',scrollY>30);
    if(shell&&track&&!reduced){const r=shell.getBoundingClientRect(), total=shell.offsetHeight-innerHeight, sp=clamp(-r.top/total,0,1), maxX=Math.max(0,track.scrollWidth-innerWidth);track.style.transform=`translate3d(${-sp*maxX}px,0,0)`;projectProgress.style.width=(sp*100)+'%';}
    ticking=false;
  }
  addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true}},{passive:true}); addEventListener('resize',updateScroll); updateScroll();

  // ---------- Capability image morphing ----------
  const capRows=$$('.cap-row'), capImgs=$$('.cap-image');
  const capEmblem=$('#capEmblem');
  if(reduced) $$('.path-emblem svg').forEach(s=>s.pauseAnimations());
  function activateCap(index){capRows.forEach((r,i)=>r.classList.toggle('is-active',i===index));capImgs.forEach((im,i)=>im.classList.toggle('is-active',i===index));if(capEmblem)capEmblem.dataset.cap=index;}
  capRows.forEach((row,i)=>{row.addEventListener('mouseenter',()=>activateCap(i));row.addEventListener('focusin',()=>activateCap(i));});
  const capObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){const i=capRows.indexOf(e.target);if(i>-1)activateCap(i)}})},{rootMargin:'-35% 0px -45% 0px',threshold:.01});
  capRows.forEach(r=>capObserver.observe(r));

  // ---------- Cinematic section wipes ----------
  if(!reduced){
    // A slim glass band with a glowing edge sweeps up and names the section being entered.
    const wipe=$('#sectionWipe'), wipeLabel=$('#wipeLabel'); let lastScene='hero', busy=false;
    const labelFor=(sec)=>{const idx=sec.querySelector('.section-index,.intro-label'); return (idx?idx.textContent:sec.dataset.scene||'').trim().toUpperCase();};
    const sceneObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{
      if(!e.isIntersecting||e.target.dataset.scene===lastScene||busy) return;
      lastScene=e.target.dataset.scene; busy=true;
      if(wipeLabel) wipeLabel.textContent=labelFor(e.target);
      wipe.animate([
        {transform:'translateY(0)',opacity:0},
        {opacity:1,offset:.15},
        {opacity:1,offset:.85},
        {transform:'translateY(calc(-100vh - 100%))',opacity:0}
      ],{duration:900,easing:'cubic-bezier(.65,0,.35,1)'}).onfinish=()=>{busy=false;};
    })},{threshold:.07,rootMargin:'-15% 0px -75% 0px'});
    $$('[data-scene]').forEach(s=>sceneObserver.observe(s));
  }

  // ---------- Section theme sync ----------
  const lightSections=$$('.section-light');
  const themeObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){document.body.classList.toggle('over-light',e.target.classList.contains('section-light'))}})},{threshold:.25});
  [...$$('.section-light'),...$$('.section-dark')].forEach(s=>themeObserver.observe(s));

  // ---------- Catalog ----------
  const PROJECTS = window.PORTFOLIO_PROJECTS || [];
  const CAT_LABEL = { product: 'Product', client: 'Client', opensource: 'Open source' };
  const esc = (s) => String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const liveHref = (p) => (p.url || '').trim();
  const liveProjects = () => PROJECTS.filter((p) => liveHref(p));
  const statProjects = $('#statProjects');
  if (statProjects) statProjects.textContent = (liveProjects().length || 50) + '+';

  let activeFilter = 'all';
  let query = '';
  function renderArchive() {
    const grid = $('#archiveGrid');
    const meta = $('#archiveMeta');
    if (!grid || !meta) return;
    const q = query.trim().toLowerCase();
    const list = liveProjects().filter((p) => {
      const catOk = activeFilter === 'all' || p.category === activeFilter;
      if (!catOk) return false;
      if (!q) return true;
      return [p.title, p.description, ...(p.tags || []), p.category].join(' ').toLowerCase().includes(q);
    });
    meta.textContent = `${list.length} live site${list.length === 1 ? '' : 's'} · ${activeFilter === 'all' ? 'all categories' : CAT_LABEL[activeFilter]}`;
    const liveEmblem = $('#liveEmblem');
    if (liveEmblem) {
      $('#liveEmblemCount').textContent = `${list.length} LIVE`;
      liveEmblem.dataset.filter = activeFilter;
      liveEmblem.classList.remove('is-bump'); void liveEmblem.offsetWidth; liveEmblem.classList.add('is-bump');
      if (reduced) liveEmblem.querySelector('svg').pauseAnimations();
    }
    if (!list.length) {
      grid.innerHTML = `<p class="empty-state">No live sites match that filter. Try another category or search.</p>`;
      return;
    }
    const ACCENTS = [['#53e8ff','#9c63ff'],['#ff65d8','#ff9f43'],['#c8ff53','#2ee59d'],['#9c63ff','#ff65d8'],['#ff9f43','#ffd84d'],['#2ee59d','#53e8ff'],['#ff5e7a','#9c63ff'],['#4d8bff','#53e8ff']];
    grid.innerHTML = list.map((p, i) => { const [c1, c2] = ACCENTS[i % ACCENTS.length]; return `
      <a class="archive-card cursor-target" style="--c1:${c1};--c2:${c2}" data-cursor="OPEN" href="${esc(liveHref(p))}" target="_blank" rel="noopener noreferrer">
        <span class="cat">${esc(CAT_LABEL[p.category] || p.category)} · Live</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="chips">${(p.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <span class="visit">Visit live site <b>↗</b></span>
      </a>
    `; }).join('');
    if (finePointer && !reduced) {
      $$('.archive-card.cursor-target').forEach(el => {
        el.addEventListener('mouseenter', () => { const cursor=$('#cursor'), ring=$('#cursorRing'); cursor?.classList.add('is-active'); ring?.classList.add('is-active'); if (cursor?.querySelector('span')) cursor.querySelector('span').textContent = el.dataset.cursor || 'VIEW'; });
        el.addEventListener('mouseleave', () => { $('#cursor')?.classList.remove('is-active'); $('#cursorRing')?.classList.remove('is-active'); });
      });
    }
  }

  $$('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      $$('.filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderArchive();
    });
  });
  $('#projectSearch')?.addEventListener('input', (e) => { query = e.target.value; renderArchive(); });
  renderArchive();

  if (liveProjects().length) {
    const itemList = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Projects by Md Abdul Awal',
      itemListElement: liveProjects().map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: p.title,
          description: p.description,
          url: liveHref(p),
          applicationCategory: 'WebApplication',
          author: { '@id': 'https://awal.bro.bd/#person' }
        }
      }))
    };
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(itemList);
    document.head.appendChild(s);
  }

  const themeColor = document.querySelector('meta[name="theme-color"]');
  const syncThemeColor = () => { if (themeColor) themeColor.content = root.dataset.theme === 'light' ? '#f0f1eb' : '#05060a'; };
  $('#themeToggle')?.addEventListener('click', syncThemeColor);
  syncThemeColor();

  $('#year').textContent=new Date().getFullYear();
  initBackgroundWebGL(); initGSAP();
})();
