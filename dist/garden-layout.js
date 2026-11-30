export function bootGardenLayout() {
  const button = document.querySelector('[data-action="garden-wide"]');
  if (!button) return;
  let wide = false;
  try {
    wide = localStorage.getItem("bong-garden-wide") === "true";
  } catch {}
  const apply = () => {
    document.body.classList.toggle("garden-wide", wide);
    button.setAttribute("aria-pressed", String(wide));
    button.textContent = wide ? "☰ Hiện menu" : "⛶ Mở rộng khung học";
  };
  button.onclick = () => {
    wide = !wide;
    try {
      localStorage.setItem("bong-garden-wide", String(wide));
    } catch {}
    apply();
  };
  apply();
}
