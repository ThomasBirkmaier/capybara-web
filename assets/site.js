/* Light and dark switch. The choice is kept in this browser only. */
(() => {
  const root = document.documentElement, b = document.getElementById('theme');
  if (!b) return;
  b.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });
})();
