# AGENTS.md — Rules for AI agents and developers

ApexTerra has three parts that talk to each other:

1. **Canvas host** — `canvas-host/apexterra-canvas.html`, a single-file app the user pastes into their own Gemini Canvas. It generates images and relays Gemini text/audio calls.
2. **Chrome MV3 extension** — `extension/` (`manifest.json`, `background.js`, `app.*`, `canvas-bridge.js`, `lib/`).
3. **Animation studio** — `extension/studio/` (studio page, stage iframe, scene modules).

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for how they connect.

## 1. Product rules (non-negotiable)

- **Free, no accounts.** There is no license system, login, license server, device lock, paywall or paid proxy. Do not add one, and do not add "upgrade" copy.
- **AI runs on the user's side:** first through the user's Gemini Canvas tab, optionally through a Gemini API key the user enters (stored only in `chrome.storage.local`). No ApexTerra server exists.
- **No telemetry.** No analytics, crash reporting or remote config calls.
- **Multiple Canvas tabs are allowed.** There is no "one tab per license" cap; concurrency limits exist only to respect Gemini rate limits.
- **US English** for all UI copy, default prompts and sample content. Follow [docs/BRAND.md](docs/BRAND.md).
- **Original identity only.** Do not copy names, logos, mascots, UI text or assets from any other product.

## 2. Naming

- DOM attributes: `data-ax`, `data-ax-*`. CSS classes and custom properties: `ax-*`, `--ax-*`.
- `postMessage` channels: `axText`, `axAudio`, `axRefs`, `axRaw` (replies `axTextResult`, `axAudioResult`, `axRefsReady`, `axRawResult`).
- Extension ↔ content-script commands: `{ axCmd: 'PING' | 'CAPABILITIES' | 'RUN_PROMPT' | ... }`.
- Storage keys: `ax_*` in `chrome.storage.local`; IndexedDB database `ax_media`, store `media`.

## 3. Canvas host

- **Never change `const apiKey = "";`.** Gemini Canvas injects credentials at runtime through this empty value.
- Do not change model lists without an explicit instruction in the issue.
- No `localStorage` / `sessionStorage` in the host; job state lives in page memory.
- Every `message` listener must check `event.source === window`.
- Capability flags on `<html>` (`data-ax-text="1"`, `data-ax-audio="1"`, `data-ax-refs="1"`, `data-ax-vision="1"`, `data-ax-raw="1"`) are set only for bridges that actually exist.
- The `data-ax="..."` automation selectors are a contract with `canvas-bridge.js`; change both sides together.

## 4. Extension (MV3)

- **No inline scripts or inline event handlers** in any extension page (`app.html`, `studio/*.html`). Bootstrap code goes in separate files (`lib/boot-guard.js`, `studio/scene-boot.js`).
- `canvas-bridge.js` is injected into `https://*.scf.usercontent.goog/*` (`all_frames`, `match_origin_as_fallback`) and may also be injected with `chrome.scripting.executeScript`.
- `chrome.storage.local` holds metadata and settings only. Audio, images and other blobs go to IndexedDB through the media store module.
- Never silently overwrite a project that already has generated images; fork it.
- Respect manual prompt edits (`customPrompt === true`); automatic re-planning must not overwrite them.

## 5. `lib/` modules

- Pure modules (prompts, scenes, director, languages, styles/presets, ideas, assistant) **must not touch the DOM, `window` or `chrome.*`** so they can be imported and tested in Node. `npm run check` imports them in Node to enforce this.
- Browser-only modules (canvas bridge client, media store, audio, effects, render, subtitle, watermark) may use browser APIs.

## 6. Studio

- The studio writes the scene spec to `window.__AX_SPEC` and loads `scene.html?js=<id>`.
- `scene-boot.js` copies `window.parent.__AX_SPEC` and imports the module listed in `scenes/index.js`.
- A scene module must set `window.AX_SIZE = [W, H]`, `window.AX_DURATION` (seconds), `window.renderFrame(t, fps)` and `window.ready = true` (or `window.sceneError`).
- Do not add cross-origin elements to the stage DOM (it taints the canvas used for encoding).

## 7. Workflow

- One branch per issue, PR into `main` of `defclipper-bit/Tita`.
- Every PR description includes manual verification steps (load unpacked).
- Before opening a PR: `npm run check` passes, and the extension loads unpacked with no errors on `chrome://extensions`.
- Test layouts at `16:9`, `9:16` (and `1:1` for the studio) when touching effects, subtitles or watermark.
