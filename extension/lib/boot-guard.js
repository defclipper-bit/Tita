// CSP-safe boot guard (classic script, loaded before app.js).
// Shows a readable message if a module fails to load instead of a blank panel.

(() => {
  function show(message) {
    const box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = 'margin:16px;padding:12px;border-radius:8px;background:#3b1212;color:#fde2e2;font:13px/1.4 system-ui';
    box.textContent = `ApexTerra couldn't start: ${message}. Try reloading the extension.`;
    (document.body || document.documentElement).prepend(box);
  }

  window.addEventListener('error', (e) => {
    if (e && e.target && e.target.tagName === 'SCRIPT') show(`failed to load ${e.target.src}`);
  }, true);

  window.addEventListener('unhandledrejection', (e) => {
    console.error('[ApexTerra] unhandled rejection:', e.reason);
  });
})();
