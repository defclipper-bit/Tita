# ApexTerra architecture (overview)

Everything heavy — silence trimming, subtitle sync, effects, audio mixing and MP4 encoding — runs in the user's browser. There is no ApexTerra backend.

```
+---------------------------------------------------------------+
|                 Chrome MV3 extension (extension/)             |
|  background.js  -> opens side panel                           |
|  app.html/app.js -> 4-step pipeline + queue runner            |
|  lib/*           -> pure logic + browser modules              |
|  studio/         -> animation studio (stage iframe -> MP4)    |
+---------------+-----------------------------------------------+
                | chrome.tabs.sendMessage({ axCmd })
                v
+---------------------------------------------------------------+
| canvas-bridge.js (content script in *.scf.usercontent.goog)   |
|  reads data-ax-* flags, drives [data-ax="..."] controls,      |
|  relays window.postMessage (axText / axAudio / axRefs / axRaw) |
+---------------+-----------------------------------------------+
                | DOM + window.postMessage
                v
+---------------------------------------------------------------+
| Canvas host (canvas-host/apexterra-canvas.html)               |
|  runs inside the user's own Gemini Canvas                     |
|  image queue + text/audio/raw bridges, const apiKey = ""      |
+---------------+-----------------------------------------------+
                | HTTPS (credentials injected by Canvas)
                v
          Google Gemini API (user's own account)
```

Optional path: if the user saves their own Gemini API key in settings, the extension may call the Gemini API directly. There is no other fallback.

## Pipeline (planned)

1. **Prepare** — title/idea, niche style preset, characters, AI script, voice-over upload.
2. **Trim & sync** — silence detection, transcription (Canvas), word-to-time alignment, scene split.
3. **Scenes & images** — prompt per scene, queued image generation on the Canvas host, retries with adaptive throttling.
4. **Render** — effects, music with ducking, subtitles, watermark, WebCodecs MP4 encode (streamed to disk when supported).

## Storage

| Where | What |
| :--- | :--- |
| `chrome.storage.local` (`ax_*`) | project index and metadata, settings, optional API key |
| IndexedDB `ax_media` / `media` | audio, images, generated assets |
| Canvas host memory | job queue, pending reference images (not persisted) |
