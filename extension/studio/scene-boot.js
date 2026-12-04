// Stage bootstrap (separate file because MV3 CSP forbids inline scripts).
// Copies the parent's spec, then imports ./scenes/<js>.js listed in scenes/index.js.

import { SCENE_MODULES } from './scenes/index.js';

const params = new URLSearchParams(location.search);
const key = params.get('js') || 'placeholder';

try {
  window.__AX_SPEC = window.parent && window.parent.__AX_SPEC ? window.parent.__AX_SPEC : null;
  const file = SCENE_MODULES[key];
  if (!file) throw new Error(`Unknown scene module: ${key}`);
  await import(`./scenes/${file}`);
} catch (err) {
  window.sceneError = String(err && err.message ? err.message : err);
  document.body.textContent = window.sceneError;
}
