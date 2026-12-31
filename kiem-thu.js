(() => {
  const LS_KEY = "cnpm_comp269_state_v1";
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const printBtn = document.getElementById("printBtn");
  const toggleAllBtn = document.getElementById("toggleAllSolutions");

  function loadTheme() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return "light";
      const parsed = JSON.parse(raw);
      return parsed.theme === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  }

  function saveTheme(theme) {
    try {
      const raw = localStorage.getItem(LS_KEY);
      const parsed = raw ? JSON.parse(raw) : { bookmarks: [], wrongIds: [] };
      parsed.theme = theme;
      localStorage.setItem(LS_KEY, JSON.stringify(parsed));
    } catch {
      // ignore storage errors
    }
  }

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    themeIcon.textContent = t === "dark" ? "☀️" : "🌙";
    themeLabel.textContent = t === "dark" ? "Sáng" : "Tối";
  }

  let currentTheme = loadTheme();
  applyTheme(currentTheme);

  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(currentTheme);
    saveTheme(currentTheme);
  });

  printBtn.addEventListener("click", () => window.print());

  const solButtons = Array.from(document.querySelectorAll(".toggle-sol"));
  let allOpen = false;

  solButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const willOpen = target.classList.contains("hidden");
      target.classList.toggle("hidden", !willOpen);
      btn.textContent = willOpen ? "Ẩn lời giải" : (btn.dataset.target.startsWith("sol-m") ? "Xem đáp án" : "Xem lời giải");
    });
  });

  toggleAllBtn.addEventListener("click", () => {
    allOpen = !allOpen;
    solButtons.forEach((btn) => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      target.classList.toggle("hidden", !allOpen);
      btn.textContent = allOpen ? "Ẩn lời giải" : (btn.dataset.target.startsWith("sol-m") ? "Xem đáp án" : "Xem lời giải");
    });
    toggleAllBtn.textContent = allOpen ? "Ẩn tất cả đáp án" : "Hiện tất cả đáp án";
  });
})();
