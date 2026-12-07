(() => {
  const dates = document.querySelectorAll("[data-year]");
  dates.forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
  document.querySelectorAll("img[loading=lazy]").forEach((image) => {
    image.addEventListener("load", () => image.classList.add("loaded"), {
      once: true,
    });
  });
})();
