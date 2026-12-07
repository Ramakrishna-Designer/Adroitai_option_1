(() => {
  const figure = document.querySelector(".about-layout figure");
  let pending = false;
  function draw() {
    pending = false;
    if (
      document.documentElement.classList.contains("motion-paused") ||
      scrollY > innerHeight ||
      innerWidth < 761
    )
      return;
    figure.style.setProperty(
      "--about-shift",
      Math.min(scrollY * 0.035, 14) + "px",
    );
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(draw);
      }
    },
    { passive: true },
  );
  document.querySelectorAll(".value").forEach((value) =>
    value.addEventListener("toggle", () => {
      if (
        value.open &&
        !document.documentElement.classList.contains("motion-paused")
      )
        value
          .querySelector("summary>.icon")
          .animate?.(
            [
              { transform: "scale(.8) rotate(-12deg)" },
              { transform: "scale(1) rotate(0)" },
            ],
            { duration: 320 },
          );
    }),
  );
})();
