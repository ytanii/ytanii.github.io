function addThemeToggle() {
  document
    .querySelector(".nav-bar")
    .insertAdjacentHTML(
      "beforeend",
      `<li><label class="theme-toggle" title="Switch theme"><input type="checkbox" id="theme" aria-label="Switch theme" autocomplete="off"><svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg></label></li>`,
    );

  const toggle = document.getElementById("theme");
  const systemDark = matchMedia("(prefers-color-scheme: dark)");
  // Checked means "opposite of the system theme", so recompute it from the
  // saved theme whenever the system theme changes.
  const syncToggle = () => {
    const saved = localStorage.getItem("theme");
    toggle.checked = saved !== null && (saved === "dark") !== systemDark.matches;
  };
  try {
    syncToggle();
    systemDark.addEventListener("change", syncToggle);
    toggle.addEventListener("change", () => {
      if (toggle.checked)
        localStorage.setItem("theme", systemDark.matches ? "light" : "dark");
      else localStorage.removeItem("theme");
    });
  } catch {}
}
