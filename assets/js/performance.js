(() => {
  const html = document.documentElement;
  html.classList.add("js");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let saved = null;
  try {
    const stored = localStorage.getItem("adroit-pause");
    saved = stored === null ? null : stored === "true";
  } catch {}
  const motionNotice = document.createElement("div");
  motionNotice.className = "motion-notice";
  motionNotice.hidden = true;
  motionNotice.setAttribute("role", "status");
  const noticeText = document.createElement("span");
  noticeText.textContent = "Animations are paused";
  const resumeButton = document.createElement("button");
  resumeButton.type = "button";
  resumeButton.textContent = "Resume motion";
  motionNotice.append(noticeText, resumeButton);
  document.body.append(motionNotice);
  function apply() {
    const paused = saved === null ? preference.matches : saved;
    html.classList.toggle("motion-paused", paused);
    html.classList.toggle("motion-enabled", !paused);
    motionNotice.hidden = !paused;
    document.querySelectorAll(".motion-toggle").forEach((button) => {
      button.setAttribute("aria-pressed", String(paused));
      button.querySelector("span").textContent = paused ? "Resume motion" : "Pause motion";
      button
        .querySelector("use")
        .setAttribute(
          "href",
          "#ui-" + (paused ? "play" : "pause"),
        );
      button.disabled = false;
    });
    document.dispatchEvent(new CustomEvent("motionchange", { detail: paused }));
  }
  function toggleMotion() {
      saved = !html.classList.contains("motion-paused");
      try {
        localStorage.setItem("adroit-pause", String(saved));
      } catch {}
      apply();
  }
  document.querySelectorAll(".motion-toggle").forEach((button) =>
    button.addEventListener("click", toggleMotion),
  );
  resumeButton.addEventListener("click", toggleMotion);
  preference.addEventListener("change", apply);
  apply();
  if ("IntersectionObserver" in window) {
    const visibility = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "offscreen-motion",
            !entry.isIntersecting,
          );
        }),
      { rootMargin: "70px" },
    );
    document
      .querySelectorAll(
        ".marquee,.network-map,.module-sculpture,.record-art,.closing-art",
      )
      .forEach((el) => visibility.observe(el));
  }
})();
