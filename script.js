// Theme: follows the system setting until the visitor chooses one.
// The initial theme is set by the inline script in <head> to avoid a flash.
const root = document.documentElement;
const toggle = document.querySelector(".theme");

function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
}
setTheme(root.dataset.theme || "light");

toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // Storage is blocked: the choice lasts for this page only.
  }
});
