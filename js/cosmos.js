(() => {
  "use strict";
  const canvas = document.querySelector("#starfield");
  const context = canvas?.getContext("2d");
  const toggle = document.querySelector("#motion-toggle");
  const stage = document.querySelector(".orbital-stage");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(pointer: fine)");
  let paused = preference.matches,
    frame = 0,
    last = 0,
    width = 0,
    height = 0,
    stars = [],
    pointer = { x: 0, y: 0 },
    time = 0;
  try {
    const saved = localStorage.getItem("wl-motion");
    if (saved === "paused") paused = true;
  } catch {}
  function labels() {
    const lang = document.documentElement.lang.startsWith("en")
      ? "en"
      : document.documentElement.lang.startsWith("es")
        ? "es"
        : "pt";
    return window.PORTFOLIO_CONTENT.translations[lang];
  }
  function updateControl() {
    const text = labels()[paused ? "resumeMotion" : "pauseMotion"];
    toggle.setAttribute("aria-label", text);
    toggle.querySelector("span").textContent = text;
    toggle.setAttribute("aria-pressed", String(paused));
    document.body.dataset.motion = paused ? "paused" : "running";
  }
  function draw() {
    if (!context) return;
    context.clearRect(0, 0, width, height);
    for (const star of stars) {
      const x = (star.x * width + pointer.x * star.depth + width) % width;
      const y =
        (star.y * height + time * star.speed + pointer.y * star.depth) % height;
      const alpha = paused
        ? star.alpha
        : star.alpha * (0.78 + 0.22 * Math.sin(time * 0.0005 + star.phase));
      context.fillStyle = `rgba(${star.color},${alpha})`;
      context.beginPath();
      context.arc(x, y, star.size, 0, Math.PI * 2);
      context.fill();
      if (star.size > 1.3) {
        context.fillStyle = `rgba(135,198,255,${alpha * 0.12})`;
        context.beginPath();
        context.arc(x, y, star.size * 4, 0, Math.PI * 2);
        context.fill();
      }
    }
  }
  function tick(now) {
    if (paused || document.hidden) {
      frame = 0;
      return;
    }
    if (now - last > 32) {
      time += Math.min(now - last, 50);
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function start() {
    if (context && !paused && !document.hidden && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    draw();
  }
  function resize() {
    if (!context) return;
    width = innerWidth;
    height = innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(
      175,
      Math.max(60, Math.floor((width * height) / 9000)),
    );
    stars = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.2 + 0.25,
      alpha: Math.random() * 0.55 + 0.15,
      depth: Math.random() * 15,
      speed: Math.random() * 0.0006,
      phase: Math.random() * 6,
      color: Math.random() > 0.65 ? "170,151,255" : "150,210,255",
    }));
    draw();
  }
  function setPaused(value) {
    paused = value;
    updateControl();
    if (paused) {
      pointer = { x: 0, y: 0 };
      stage.style.removeProperty("--tilt-x");
      stage.style.removeProperty("--tilt-y");
      stop();
    } else start();
  }
  toggle.addEventListener("click", () => {
    setPaused(!paused);
    try {
      localStorage.setItem("wl-motion", paused ? "paused" : "running");
    } catch {}
  });
  preference.addEventListener("change", (e) => setPaused(e.matches));
  document.addEventListener("visibilitychange", () =>
    document.hidden ? stop() : start(),
  );
  window.addEventListener("resize", resize, { passive: true });
  stage.addEventListener("pointermove", (event) => {
    if (paused || !finePointer.matches) return;
    const r = stage.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5,
      y = (event.clientY - r.top) / r.height - 0.5;
    stage.style.setProperty("--tilt-x", `${x * 6}deg`);
    stage.style.setProperty("--tilt-y", `${-y * 5}deg`);
    pointer = { x: x * 0.9, y: y * 0.9 };
  });
  stage.addEventListener("pointerleave", () => {
    stage.style.setProperty("--tilt-x", "0deg");
    stage.style.setProperty("--tilt-y", "0deg");
    pointer = { x: 0, y: 0 };
  });
  let scrollFrame = 0;
  const progress = document.querySelector(".reading-progress");
  window.addEventListener(
    "scroll",
    () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        const total = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
        scrollFrame = 0;
      });
    },
    { passive: true },
  );
  new MutationObserver(updateControl).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  if ("IntersectionObserver" in window && !preference.matches) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-pending");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(
        ".section-heading,.about-grid,.practice-grid,.experience-row,.case-feature,.case-secondary,.open-source-band,.expertise-grid",
      )
      .forEach((el) => {
        el.classList.add("cosmic-reveal");
        if (el.getBoundingClientRect().top > innerHeight)
          el.classList.add("is-pending");
        observer.observe(el);
      });
  }
  resize();
  updateControl();
  start();
})();
