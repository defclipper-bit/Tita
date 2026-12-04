// ApexTerra main UI controller (scaffold).
// Real pipeline (projects, queue, render) will be added in follow-up issues.

const params = new URLSearchParams(location.search);
const isPanel = params.get('mode') === 'panel';
document.documentElement.dataset.axMode = isPanel ? 'panel' : 'tab';

const versionEl = document.getElementById('axVersion');
if (versionEl) versionEl.textContent = `v${chrome.runtime.getManifest().version}`;

const openTabBtn = document.getElementById('axOpenTab');
if (openTabBtn) {
  openTabBtn.hidden = !isPanel;
  openTabBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('app.html') });
  });
}

const studioBtn = document.getElementById('axOpenStudio');
if (studioBtn) {
  studioBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('studio/studio.html') });
  });
}
