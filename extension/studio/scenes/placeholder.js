// Placeholder scene. Implements the stage contract the studio renderer relies on:
// window.AX_SIZE = [W, H], window.AX_DURATION (s), window.renderFrame(t, fps), window.ready.

const spec = window.__AX_SPEC || {};
window.AX_SIZE = spec.ratio === '16:9' ? [1920, 1080] : [1080, 1920];
window.AX_DURATION = spec.durationSec || 3;

const label = document.createElement('div');
document.body.appendChild(label);

window.renderFrame = (t) => {
  label.textContent = `Stage ready · ${t.toFixed(1)}s`;
};

window.renderFrame(0);
window.ready = true;
