(() => {
  const nav = document.querySelector("#primary-nav");
  const toggle = document.querySelector(".menu-toggle");
  const media = matchMedia("(max-width:760px)");
  function setOpen(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation",
    );
    toggle
      .querySelector("use")
      .setAttribute("href", "#ui-" + (open ? "x" : "menu"));
  }
  toggle.addEventListener("click", () =>
    setOpen(!nav.classList.contains("open")),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest(".header")) setOpen(false);
  });
  nav.addEventListener("click", () => setOpen(false));
  media.addEventListener("change", () => setOpen(false));
  const header = document.querySelector(".header");
  let compact = false;
  function updateHeader() {
    const next = compact ? scrollY > 20 : scrollY > 90;
    if (next !== compact) {
      compact = next;
      header.classList.toggle("compact", next);
    }
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
})();
