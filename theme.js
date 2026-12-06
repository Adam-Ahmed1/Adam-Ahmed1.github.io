// Runs in <head>, before the page paints, so a saved light theme never flashes dark first.
// script.js saves the choice under the same 'portfolio-theme' key when the switch is used.
try {
  document.documentElement.dataset.theme = localStorage.getItem('portfolio-theme') || 'dark';
} catch {
  document.documentElement.dataset.theme = 'dark';
}
