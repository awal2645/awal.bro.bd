(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;
  const desktop = window.matchMedia("(min-width: 901px)").matches;

  const boot = document.getElementById("boot");
  if (boot) {
    window.setTimeout(() => boot.classList.add("is-done"), reduced ? 0 : 1100);
  }

  /* Neural field */
  const canvas = document.getElementById("neural");
  if (canvas && !reduced) {
    const ctx = canvas.getContext("2d", { alpha: true });
    const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    let nodes = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawn();
    };

    const spawn = () => {
      const count = innerWidth < 700 ? 28 : innerWidth < 1100 ? 46 : 64;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.6 + 0.6
      }));
    };

    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const linkDist = innerWidth < 700 ? 92 : 132;

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > innerWidth) n.vx *= -1;
        if (n.y < 0 || n.y > innerHeight) n.vy *= -1;

        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 220 * 220) {
          n.vx += dx * 0.000018;
          n.vy += dy * 0.000018;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.22;
            ctx.strokeStyle = `rgba(124,255,178,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = "rgba(124,255,178,.85)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = "rgba(124,255,178,.12)";
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 46, 0, Math.PI * 2);
      ctx.stroke();

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(tick);
    });

    window.addEventListener("resize", resize);
    resize();
    raf = requestAnimationFrame(tick);
  }

  /* Cursor */
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (fine && !reduced && dot && ring) {
    document.body.classList.add("has-cursor");
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let rx = x;
    let ry = y;

    window.addEventListener("pointermove", (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
    }, { passive: true });

    const follow = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(follow);
    };
    follow();

    const hoverSel = "a, button, .filter-btn, .search, .project, .archive-card";
    document.addEventListener("pointerover", (e) => {
      if (e.target.closest(hoverSel)) ring.classList.add("is-hover");
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target.closest(hoverSel)) ring.classList.remove("is-hover");
    });
  }

  /* Scroll progress */
  const bar = document.getElementById("scrollProgress");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    if (bar) bar.style.width = `${p * 100}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Horizontal work rail */
  const wrap = document.querySelector(".work-rail-wrap");
  const rail = document.getElementById("featuredGrid");
  const bindRail = () => {
    if (!wrap || !rail || reduced) return;
    if (!window.matchMedia("(min-width: 901px)").matches) {
      rail.style.transform = "";
      return;
    }
    const rect = wrap.getBoundingClientRect();
    const total = wrap.offsetHeight - innerHeight;
    const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
    const p = total > 0 ? scrolled / total : 0;
    const maxX = Math.max(rail.scrollWidth - innerWidth + 48, 0);
    rail.style.transform = `translate3d(${-maxX * p}px,0,0)`;
  };
  window.addEventListener("scroll", bindRail, { passive: true });
  window.addEventListener("resize", bindRail);
  window.setTimeout(bindRail, 60);
  window.setTimeout(bindRail, 400);

  /* Magnetic buttons */
  if (fine && !reduced && desktop) {
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.22}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }
})();
