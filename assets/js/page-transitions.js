(() => {
  if (
    !document.body.classList.contains("page-index") ||
    location.hash ||
    document.documentElement.classList.contains("motion-paused")
  )
    return;
  try {
    if (sessionStorage.getItem("adroit-introduced")) return;
    sessionStorage.setItem("adroit-introduced", "1");
  } catch {
    // Storage can be unavailable; the introduction can still play.
  }
  if (matchMedia("(max-width:760px)").matches) {
    // Introduce the mark in the header while the mobile hero remains readable.
    const brand = document.querySelector(".brand");
    brand.animate?.(
      [{ clipPath: "inset(0 80% 0 0)" }, { clipPath: "inset(0)" }],
      { duration: 450 },
    );
    return;
  }
  const intro = document.createElement("div");
  intro.className = "brand-intro";
  intro.setAttribute("aria-hidden", "true");
  const symbol = document.createElement("img");
  symbol.src = "assets/logos/animated.svg";
  symbol.alt = "";
  intro.append(symbol);
  document.body.append(intro);
  setTimeout(() => intro.remove(), 850);
})();
