{
  const root = document.documentElement;
  const btn = document.getElementById('themeBtn');
  const media = matchMedia('(prefers-color-scheme: dark)');

  const apply = theme => {
    root.dataset.theme = theme;
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.title = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    }
  };

  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');

  if (btn) {
    btn.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    });
  }

  // follow the system setting until the visitor makes their own choice
  media.addEventListener('change', e => {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
    if (saved !== 'light' && saved !== 'dark') apply(e.matches ? 'dark' : 'light');
  });
}
