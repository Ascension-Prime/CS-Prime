// Rivalry is a page of the study app: the theme follows the app around it. Opened by itself, it goes to the app.
(() => {
  if (parent === window) return location.replace('../');
  const root = document.documentElement, out = parent.document.documentElement;
  const set = () => {
    const t = out.dataset.theme; root.dataset.theme = t === 'dark' ? 'dark' : 'light';
    const c = t === 'paper' ? { bg: '#f1e9da', card: '#fbf7ef', fill: 'rgba(120,96,60,.13)', line: 'rgba(90,70,40,.14)', ink: '#2b2620', muted: '#665c4c' } : null;
    ['bg', 'card', 'fill', 'line', 'ink', 'muted'].forEach(k => c ? root.style.setProperty('--' + k, c[k]) : root.style.removeProperty('--' + k));
  };
  set(); new MutationObserver(set).observe(out, { attributes: true, attributeFilter: ['data-theme'] });
})();
