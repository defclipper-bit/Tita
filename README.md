# ApexTerra

**From blank page to finished video, right in your browser.**

ApexTerra is a free, open-source Chrome extension for faceless YouTube, Shorts, TikTok and Reels creators. It walks you through a 4-step route — script, voice sync, scene images, MP4 render — and does all the heavy lifting locally.

- **100% free.** No account, no license key, no paywall, no paid backup server.
- **Your AI, your account.** Text, transcription and images run through your own Gemini Canvas tab. You can optionally add your own Gemini API key (stored locally).
- **Local-first.** Projects, media and settings live in your browser (`chrome.storage.local` + IndexedDB). No telemetry.

> **Status:** early scaffold (v0.1.0). The extension loads and opens its side panel; the production workflow is being built issue by issue.

## Repository layout

```
extension/          Chrome MV3 extension (load this folder unpacked)
  manifest.json
  background.js     service worker: opens the side panel
  app.html/.js/.css main UI (side panel + full tab)
  canvas-bridge.js  content script for the Gemini Canvas frame
  lib/              core modules (pure ones are DOM-free and testable in Node)
  studio/           animation studio (stage iframe + scene modules)
  icons/            logo.svg + generated PNG icons
canvas-host/        single-file app you paste into Gemini Canvas
docs/               brand guide, architecture notes
scripts/            repo checks and asset generators
```

## Try it

1. Clone this repo.
2. Open `chrome://extensions`, turn on **Developer mode**.
3. Click **Load unpacked** and pick the `extension/` folder.
4. Click the ApexTerra icon in the toolbar — the side panel opens.

## Development

```bash
npm run check     # manifest + forbidden-string + DOM-free module checks (Node 18+)
python scripts/make-icons.py   # regenerate PNG icons (needs Pillow)
```

Read [AGENTS.md](AGENTS.md) before contributing, and [docs/BRAND.md](docs/BRAND.md) for voice, colors and the mascot.

## License

[MIT](LICENSE)
