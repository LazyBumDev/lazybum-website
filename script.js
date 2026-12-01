// ============================================================
// SCRIPT: regelt het wisselen tussen licht en donker
// ============================================================

const KEY = "theme";   // onder deze naam onthoudt de browser de keuze

// Welk thema? Eerst de keuze die de bezoeker eerder maakte, anders de instelling van zijn apparaat.
function getPreferred() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch (e) {}
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Zet het thema op de pagina. style.css kleurt alles om zodra <html> data-theme="dark" heeft.
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const button = document.getElementById("theme-toggle");
  if (button) {
    button.textContent = theme === "dark" ? "Light" : "Dark";   // toont waar je naartoe wisselt
    button.setAttribute("aria-pressed", theme === "dark");
  }
}

// Meteen uitvoeren, nog voordat de pagina getekend wordt, zodat er geen wit flitsje is
applyTheme(getPreferred());

// Zodra de pagina geladen is bestaat de knop: zet de tekst goed en reageer op klikken
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(document.documentElement.dataset.theme);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
  });
});
