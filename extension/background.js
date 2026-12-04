// ApexTerra service worker.
// Opens the side panel when the toolbar icon is clicked. Nothing else yet.

chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch((err) => console.warn('[ApexTerra] setPanelBehavior failed:', err));
});
