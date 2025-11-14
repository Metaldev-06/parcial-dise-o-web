const THEME_KEY = "ficha-personal-theme";
const html = document.documentElement;
const toggleBtn = document.getElementById("btn-toggle-theme");

(function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  } else {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    html.setAttribute("data-theme", prefersDark ? "dark" : "light");
  }

  updateButtonText();
})();

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    html.setAttribute("data-theme", newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
    updateButtonText();
  });
}

function updateButtonText() {
  if (!toggleBtn) return;

  const isDark = html.getAttribute("data-theme") === "dark";
  toggleBtn.textContent = isDark ? "☀️ Modo claro" : "🌙 Modo oscuro";
}
