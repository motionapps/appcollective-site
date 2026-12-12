// App Collective: theme switch, menu, dot field, reveals, app filter. No dependencies.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  // ---- theme switch ----
  const buttons = document.querySelectorAll("[data-set-theme]");
  const sync = () => buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setTheme === root.getAttribute("data-theme"))));
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      root.setAttribute("data-theme", b.dataset.setTheme);
      try { localStorage.setItem("ac-theme", b.dataset.setTheme); } catch (e) {}
      sync();
      field.recolor();
    })
  );
  sync();

  // ---- mobile menu ----
  const nav = document.querySelector(".nav");
  const menu = document.querySelector(".menu-btn");
  menu?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });

  // ---- dot-matrix field: slow breathing pulse, soft depth fade, pointer drift ----
  const field = (() => {
    const canvas = document.querySelector(".field");
    if (!canvas) return { recolor() {} };
    const ctx = canvas.getContext("2d");
    const GAP = 22;
    let w = 0, h = 0, dpr = 1, rgb = [59, 255, 142], raf = 0, last = 0;
    let px = 0, py = 0, tx = 0, ty = 0;

    const recolor = () => {
      const hex = getComputedStyle(root).getPropertyValue("--dot").trim().replace("#", "");
      rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) || 0);
      if (reduced.matches) draw(0);
    };
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced.matches) draw(0);
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      px += (tx - px) * 0.04; py += (ty - py) * 0.04;
      const s = t * 0.00035;
      const cx = w * 0.5 + px * 40, cy = h * 0.32 + py * 30;
      const maxR = Math.hypot(w, h) * 0.62;
      for (let y = GAP / 2; y < h; y += GAP) {
        const depth = 1 - y / h; // soft fade toward the bottom
        for (let x = GAP / 2; x < w; x += GAP) {
          const d = Math.hypot(x - cx, y - cy) / maxR;
          const wave = Math.sin(d * 9 - s * 6) * 0.5 + 0.5; // breathing rings
          const a = (0.05 + wave * 0.32) * depth * (1 - d * 0.7);
          if (a < 0.02) continue;
          ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(3)})`;
          const r = 0.6 + wave * 0.9;
          ctx.fillRect(x + px * depth * 8 - r, y + py * depth * 8 - r, r * 2, r * 2);
        }
      }
    };
    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 33) return; // ~30fps is plenty for a slow pulse
      last = t;
      draw(t);
    };
    const start = () => { cancelAnimationFrame(raf); if (reduced.matches) draw(0); else raf = requestAnimationFrame(loop); };

    addEventListener("resize", resize, { passive: true });
    addEventListener("pointermove", (e) => { tx = e.clientX / w - 0.5; ty = e.clientY / h - 0.5; }, { passive: true });
    document.addEventListener("visibilitychange", () => (document.hidden ? cancelAnimationFrame(raf) : start()));
    reduced.addEventListener?.("change", start);
    resize(); recolor(); start();
    return { recolor };
  })();

  // ---- reveals ----
  const targets = document.querySelectorAll("[data-reveal], .reveal-lines");
  if ("IntersectionObserver" in window && !reduced.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((t) => io.observe(t));
  } else {
    targets.forEach((t) => t.classList.add("is-in"));
  }

  // ---- platform filter on /apps/ ----
  const chips = document.querySelectorAll("[data-filter]");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      document.querySelectorAll("[data-platforms]").forEach((card) => {
        card.hidden = f !== "all" && !card.dataset.platforms.split("|").includes(f);
      });
    })
  );
})();
