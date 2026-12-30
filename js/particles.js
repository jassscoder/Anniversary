const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

export function startParticles(canvas) {
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return () => {};
  const state = { visible: true, running: false, frame: 0, last: 0, particles: [] };
  const fpsInterval = 1000 / 24;
  const colors = ["rgba(248,216,230,.65)", "rgba(228,194,154,.55)", "rgba(215,141,166,.48)"];

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(65, Math.ceil(window.innerWidth * window.innerHeight / 22000));
    state.particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.4 + .45,
      speed: Math.random() * .28 + .08,
      drift: (Math.random() - .5) * .22,
      alpha: Math.random() * .45 + .2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    drawStatic();
  }

  function drawStatic() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (!reducedMotion.matches) return;
    state.particles.forEach((particle) => {
      context.globalAlpha = particle.alpha;
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
  }

  function stop() {
    if (state.running) cancelAnimationFrame(state.frame);
    state.running = false;
  }

  function render(now) {
    if (!state.running) return;
    state.frame = requestAnimationFrame(render);
    if (now - state.last < fpsInterval) return;
    state.last = now - ((now - state.last) % fpsInterval);
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    state.particles.forEach((particle) => {
      particle.y += particle.speed;
      particle.x += particle.drift;
      if (particle.y > window.innerHeight + 3) { particle.y = -3; particle.x = Math.random() * window.innerWidth; }
      if (particle.x < -3) particle.x = window.innerWidth + 3;
      if (particle.x > window.innerWidth + 3) particle.x = -3;
      context.globalAlpha = particle.alpha * (.7 + Math.sin(now / 900 + particle.x) * .3);
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
  }

  function sync() {
    if (reducedMotion.matches || !state.visible || document.hidden) {
      stop();
      drawStatic();
    } else if (!state.running) {
      state.running = true;
      state.last = 0;
      state.frame = requestAnimationFrame(render);
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", sync);
  reducedMotion.addEventListener?.("change", sync);
  resize();
  sync();

  return () => {
    stop();
    observer.disconnect();
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", sync);
    reducedMotion.removeEventListener?.("change", sync);
  };
}
