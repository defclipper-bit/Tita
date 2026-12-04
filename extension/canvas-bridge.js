// ApexTerra Canvas bridge (content script, isolated world).
// Runs inside the user's Gemini Canvas frame (*.scf.usercontent.goog) and relays
// messages between the extension and the ApexTerra Canvas host page.
//
// Scaffold only: answers PING and reports capabilities from data-ax-* flags on <html>.
// RUN_PROMPT and the axText / axAudio / axRefs / axRaw channels land in later issues.

(() => {
  if (window.__axBridgeInstalled) return;
  window.__axBridgeInstalled = true;

  const FLAGS = ['text', 'audio', 'refs', 'vision', 'raw'];

  function capabilities() {
    const root = document.documentElement;
    const caps = {};
    for (const f of FLAGS) caps[f] = root.getAttribute(`data-ax-${f}`) === '1';
    return caps;
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg || typeof msg.axCmd !== 'string') return false;
    switch (msg.axCmd) {
      case 'PING':
        sendResponse({ ok: true, bridge: 'apexterra', version: 1 });
        return false;
      case 'CAPABILITIES':
        sendResponse({ ok: true, caps: capabilities() });
        return false;
      default:
        sendResponse({ ok: false, error: `Unknown command: ${msg.axCmd}` });
        return false;
    }
  });
})();
