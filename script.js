/* ============================================================
   script.js — Dark Mode Toggle Logic
   Responsibilities:
     1. Load the saved theme from localStorage on page load.
     2. Toggle the "dark" class on <body> when the switch changes.
     3. Persist the chosen theme back to localStorage.
     4. Keep all UI labels / text in sync with the current state.
   ============================================================ */

// ── ELEMENT REFERENCES ──────────────────────────────────────
const toggle      = document.getElementById('themeToggle'); // <input type="checkbox">
const toggleText  = document.querySelector('.toggle-text'); // label beside the switch
const statusBadge = document.getElementById('statusBadge'); // coloured pill below the card


// ── CONSTANTS ───────────────────────────────────────────────
const STORAGE_KEY = 'theme';   // key used in localStorage
const DARK_CLASS  = 'dark';    // class toggled on <body>


// ── HELPERS ─────────────────────────────────────────────────

/**
 * applyTheme(isDark)
 * Adds or removes the "dark" class on <body> and updates all
 * UI labels to match the requested mode.
 *
 * @param {boolean} isDark  true → Dark Mode, false → Light Mode
 */
function applyTheme(isDark) {
  // Toggle the CSS class that swaps every design token
  document.body.classList.toggle(DARK_CLASS, isDark);

  // Keep the checkbox in sync (important when called from load)
  toggle.checked = isDark;

  // Update the text label next to the toggle switch
  toggleText.textContent = isDark ? 'Dark Mode' : 'Light Mode';

  // Update the status badge below the card
  statusBadge.textContent = isDark ? 'Dark Mode' : 'Light Mode';
}

/**
 * saveTheme(isDark)
 * Persists the user's preference so it survives page refreshes.
 *
 * @param {boolean} isDark
 */
function saveTheme(isDark) {
  localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
}

/**
 * loadTheme()
 * Reads the previously saved preference from localStorage.
 * Falls back to the OS-level preference (prefers-color-scheme)
 * if the user has never interacted with the toggle.
 *
 * @returns {boolean}  true if dark mode should be active
 */
function loadTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved !== null) {
    // User has an explicit saved preference — honour it
    return saved === 'dark';
  }

  // No saved preference yet → respect the OS setting
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}


// ── INITIALISATION ───────────────────────────────────────────
// Run immediately so the page renders in the correct theme
// without any visible flash of the wrong colours.
(function init() {
  const prefersDark = loadTheme();
  applyTheme(prefersDark);
})();


// ── EVENT LISTENER ────────────────────────────────────────────
// Fires every time the user clicks the toggle switch.
toggle.addEventListener('change', function () {
  const isDark = this.checked;   // true when the switch is ON

  applyTheme(isDark);            // 1. Update the UI instantly
  saveTheme(isDark);             // 2. Persist the choice
});
