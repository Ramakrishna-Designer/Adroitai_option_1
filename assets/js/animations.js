(() => {
  if (!Element.prototype.animate) return;
  const running = new Set();
  const paused = () =>
    document.documentElement.classList.contains("motion-paused");
  function animate(el, frames, options) {
    if (!el || paused()) return;
    const effect = el.animate(frames, {
      duration: 550,
      easing: "cubic-bezier(.2,.7,.2,1)",
      ...options,
    });
    running.add(effect);
    effect.finished.catch(() => {}).finally(() => running.delete(effect));
  }
  document.addEventListener("motionchange", (e) => {
    if (e.detail) running.forEach((a) => a.cancel());
  });
  document.querySelectorAll(".hero-copy h1>*").forEach((el, i) =>
    animate(
      el,
      [
        { clipPath: "inset(0 0 100% 0)", transform: "translateY(12px)" },
        { clipPath: "inset(-12% -10% -15% -5%)", transform: "translateY(0)" },
      ],
      { duration: 650, delay: (document.querySelector(".brand-intro") ? 500 : 80) + i * 95, fill: "backwards" },
    ),
  );
  animate(
    document.querySelector(".about-layout figure"),
    [{ clipPath: "inset(0 22% 0 0)" }, { clipPath: "inset(-3%)" }],
    { duration: 850 },
  );
  animate(
    document.querySelector(".catalogue-intro h1"),
    [
      { transform: "translateX(-18px)", letterSpacing: "-.09em" },
      { transform: "none", letterSpacing: "-.072em" },
    ],
    { duration: 680 },
  );
  if ("IntersectionObserver" in window) {
    const visible = new Set();
    const revealed = new Set();
    function reveal(el) {
      if (paused() || revealed.has(el)) return;
      const frames = el.matches("figure,.solution-tile,.editorial-figure")
        ? [{ clipPath: "inset(0 12% 14% 0)", opacity: 0.5 }, { clipPath: "inset(0)", opacity: 1 }]
        : [{ transform: "translateY(32px)", opacity: 0.3 }, { transform: "none", opacity: 1 }];
      animate(el, frames, { duration: 800 });
      revealed.add(el);
    }
    const reveals = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.add(entry.target);
            reveal(entry.target);
          } else {
            visible.delete(entry.target);
            revealed.delete(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(
        "section h2,.intro-figure,.solution-tile,.editorial-figure,.approach li",
      )
      .forEach((el) => reveals.observe(el));
    document.addEventListener("motionchange", (event) => {
      if (event.detail) visible.forEach((el) => revealed.delete(el));
      else visible.forEach(reveal);
    });
  }
  if (!matchMedia("(pointer:fine)").matches) return;
  document.querySelectorAll(".solution-tile,.closing").forEach((surface) => {
    surface.addEventListener("pointermove", (event) => {
      if (paused()) return;
      const bounds = surface.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      surface.style.setProperty("--light-x", x * 100 + "%");
      surface.style.setProperty("--light-y", y * 100 + "%");
      surface.style.setProperty("--tilt", (x - 0.5) * 2.5 + "deg");
    });
  });
  document.querySelectorAll(".actions .lime,.closing .btn").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      if (paused()) return;
      const r = el.getBoundingClientRect();
      el.style.transform =
        "translate(" +
        (e.clientX - r.left - r.width / 2) * 0.07 +
        "px," +
        (e.clientY - r.top - r.height / 2) * 0.09 +
        "px)";
    });
    el.addEventListener("pointerleave", () =>
      el.style.removeProperty("transform"),
    );
  });
})();
