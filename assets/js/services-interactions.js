(() => {
  const records = [...document.querySelectorAll(".service-record")];
  const select = document.querySelector("#service-jump");
  function selectService(record, scroll) {
    if (!record) return;
    for (const item of records) item.open = item === record;
    select.value = record.id;
    if (scroll)
      requestAnimationFrame(() =>
        record.scrollIntoView({ block: "start", behavior: "instant" }),
      );
  }
  records.forEach((record) =>
    record.addEventListener("toggle", () => {
      if (record.open) {
        selectService(record, false);
      } else if (!records.some((item) => item.open)) select.value = "";
    }),
  );
  function followHash() {
    const record = records.find((item) => "#" + item.id === location.hash);
    if (record) selectService(record, true);
  }
  select.addEventListener("change", () => {
    const record = records.find((item) => item.id === select.value);
    if (!record) return;
    history.pushState(null, "", "#" + record.id);
    selectService(record, true);
    record.querySelector("summary").focus({ preventScroll: true });
  });
  window.addEventListener("hashchange", followHash);
  followHash();
})();
