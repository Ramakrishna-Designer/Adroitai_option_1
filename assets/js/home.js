(() => {
  const viewport = document.querySelector("#core-viewport");
  const image = viewport.querySelector(".core-image");
  const studies = [
    [
      "core",
      "Neural core",
      "Ribbed metallic trefoil with electric lime light along its folds",
    ],
    [
      "generative",
      "Generative form",
      "Abstract sculptural study of a generative form",
    ],
    [
      "agents",
      "Agent network",
      "Connected metallic nodes representing an agent network",
    ],
  ];
  let frame = 0;
  const label = document.querySelector(".figure-label span");
  label.setAttribute("aria-live", "polite");
  document.querySelectorAll("[data-frame]").forEach((button) =>
    button.addEventListener("click", () => {
      frame =
        (frame + Number(button.dataset.frame) + studies.length) %
        studies.length;
      const [key, title, alt] = studies[frame];
      viewport.dataset.study = key;
      viewport.dispatchEvent(new Event("studychange"));
      image.srcset =
        key === "core"
          ? "assets/images/art/core-480.webp 480w, assets/images/art/core-640.webp 640w, assets/images/art/core.webp 1254w"
          : "";
      image.src = "assets/images/art/" + key + ".webp";
      image.alt = alt;
      label.textContent =
        "FIG. 0" + (frame + 1) + "  /  " + title.toUpperCase();
      document.querySelector(".frame-count b").textContent = "0" + (frame + 1);
    }),
  );
  viewport.addEventListener("pointermove", (e) => {
    if (
      e.pointerType !== "mouse" ||
      document.documentElement.classList.contains("motion-paused")
    )
      return;
    const r = viewport.getBoundingClientRect();
    viewport.style.setProperty(
      "--art-y",
      ((e.clientX - r.left) / r.width) * 7 - 3.5 + "deg",
    );
    viewport.style.setProperty(
      "--art-x",
      3 - ((e.clientY - r.top) / r.height) * 6 + "deg",
    );
  });
  viewport.addEventListener("pointerleave", () => {
    viewport.style.removeProperty("--art-x");
    viewport.style.removeProperty("--art-y");
  });
  const detail = document.querySelector("#node-description");
  const nodes = [...document.querySelectorAll("[data-ecosystem]")];
  function chooseNode(node) {
    nodes.forEach((n) => n.setAttribute("aria-pressed", String(n === node)));
    detail.querySelector("h3").textContent = node.textContent.trim();
    detail.querySelector("p").textContent = node.dataset.description;
    detail.querySelector("a").href = "services.html#" + node.dataset.ecosystem;
  }
  nodes.forEach((node) =>
    ["click", "focus", "pointerenter"].forEach((event) =>
      node.addEventListener(event, () => chooseNode(node)),
    ),
  );
  function showArt(img, key, alt) {
    if (img.dataset.active === key) return;
    img.dataset.active = key;
    img.src = "assets/images/art/" + key + ".webp";
    img.alt = alt;
  }
  const stages = [...document.querySelectorAll(".stage")];
  if ("IntersectionObserver" in window) {
    const tracker = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const el = visible.target;
        stages.forEach((s) => s.classList.toggle("active", s === el));
        showArt(
          document.querySelector(".journey-image img"),
          el.dataset.art,
          el.querySelector(".micro").textContent + " stage concept",
        );
      },
      { rootMargin: "-22% 0px -43% 0px", threshold: [0, 0.3, 0.7] },
    );
    stages.forEach((s) => tracker.observe(s));
  }
  const industries = [...document.querySelectorAll(".industry")];
  industries.forEach((panel) =>
    panel.addEventListener("toggle", () => {
      if (!panel.open) return;
      industries.filter((p) => p !== panel).forEach((p) => (p.open = false));
      showArt(
        document.querySelector(".industry-image img"),
        panel.dataset.art,
        panel.querySelector("summary").textContent + " application concept",
      );
    }),
  );
})();
