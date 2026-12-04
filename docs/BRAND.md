# ApexTerra — Brand & Character Guide

ApexTerra is a free, local-first Chrome extension that helps US creators turn an idea into a finished MP4 (script → voice sync → scene images → render) right in the browser. No accounts, no license keys, no paywall.

**Brand idea:** *Apex* (the summit, the best take) + *Terra* (the ground you cover). ApexTerra is the expedition kit that gets a creator from a blank page to a published video. Every metaphor in the product comes from expeditions: base camp, the route, checkpoints, summit.

---

## 1. Mascot options

Three directions were explored. All of them are original, non-human, and have nothing in common with folklore creatures — no spirits, no children, no mythology.

### Option A — "Ridge", the scout rover (recommended)

- **Visual:** A small, rounded expedition rover in flat-vector style. Basalt-navy body, one big circular lens "eye" with a Summit Orange iris, two chunky tread wheels, and a thin antenna topped with a tiny orange pennant. The pennant changes state: waving = working, folded = idle, green check = done. Built from simple geometry (rounded rect + circles), so it scales from a 16 px favicon to a full-screen empty state.
- **Personality:** Upbeat field guide. Practical, quick, a little nerdy about the route. Celebrates checkpoints, never nags. Talks like mission control, not like a salesperson.
- **Why it works for the US market:** Reads instantly as "helpful tool," fits the faceless/automation creator crowd, culturally neutral, and is easy to animate (eye blink, pennant wave, wheel spin) without lip-sync.
- **Sample UI copy:**
  - Empty project: "Base camp is set. Drop an idea and I'll map the route."
  - Generating images: "Scouting 24 scenes… 9 secured."
  - Rate limit: "Trail's crowded. Taking a 75-second breather, then we roll again."
  - Render done: "Summit reached. Your MP4 is ready to download."

### Option B — "Summit", the peak coach

- **Visual:** A faceted, low-poly mountain peak with a glowing sunrise visor across its face and two stubby arms. Gradient from Glacier Teal at the base to Summit Orange at the tip.
- **Personality:** Calm, encouraging coach. Short sentences, steady energy. Good for motivation and finance niches, a bit serious for kids and horror.
- **Sample UI copy:**
  - Empty project: "Every channel starts at the trailhead. What's today's story?"
  - Generating images: "Climbing — 9 of 24 scenes done."
  - Render done: "You made the climb. Download your video."

### Option C — "Atlas", the mapmaker fox

- **Visual:** A red-orange fox in a teal field vest, rolled map under one arm, compass on a lanyard. Flat cartoon with thick outlines.
- **Personality:** Witty storyteller who loves a plot twist. Most charming of the three, but the most expensive to draw consistently, and an animal mascot pulls the brand toward kids content.
- **Sample UI copy:**
  - Empty project: "Every great story needs a map. Got an idea?"
  - Generating images: "Sketching 24 scenes… 9 inked."
  - Render done: "That's a wrap. Your MP4 is ready."

### Recommendation

**Go with Option A, Ridge.** It is the most distinctive, the cheapest to produce at every size, fits every niche in the target list (it can stay neutral in true crime and horror, playful in kids content), and its pennant gives us a built-in status indicator. Summit and Atlas can stay as alternates; nothing else in this guide depends on which mascot wins, except the mascot artwork itself.

---

## 2. Color palette

| Token | Hex | Use |
| :--- | :--- | :--- |
| `--ax-basalt-900` | `#0E1726` | App background (dark), logo tile |
| `--ax-basalt-700` | `#1E293B` | Cards, panels |
| `--ax-slate-500` | `#64748B` | Secondary text, borders |
| `--ax-sand-50` | `#F8F5EE` | Primary text on dark, light surfaces |
| `--ax-summit-500` | `#FF6B2C` | Primary action, mascot iris, apex mark |
| `--ax-summit-600` | `#E5531A` | Primary hover / pressed |
| `--ax-glacier-400` | `#2CC5B4` | Secondary accent, progress, links |
| `--ax-sky-500` | `#3B82F6` | Info |
| `--ax-success-500` | `#22C55E` | Done / success |
| `--ax-warning-500` | `#F59E0B` | Waiting / rate-limited |
| `--ax-danger-500` | `#EF4444` | Errors |

Contrast: Sand 50 on Basalt 900 is ~16:1; Basalt 900 on Summit 500 is ~6.9:1. Use **dark text** on orange buttons (white on orange only passes for large text).

## 3. Typography

All fonts are free (SIL Open Font License) and will be bundled locally in the extension — no font CDN at runtime.

| Role | Font | Notes |
| :--- | :--- | :--- |
| Display / headings | **Space Grotesk** (600–700) | Geometric, technical, a little expedition-gear |
| UI & body | **Inter** (400–600) | Highly legible at panel sizes |
| Numbers, timecodes, logs | **JetBrains Mono** (400) | Tabular figures for timelines |

Until the fonts are bundled, the scaffold falls back to `system-ui`.

## 4. Voice & tone (English, US)

- **Clear first, clever second.** Say what happens, then add personality if there is room.
- **Sentence case** for buttons and headings: "Generate script", not "Generate Script".
- **Verbs on buttons:** "Render video", "Retry failed scenes", "Download MP4".
- **Short.** Panel width is tight; aim for under 60 characters per status line.
- **No hype, no guilt.** Never "Unlock premium!" — ApexTerra is free, there is nothing to unlock.
- **Expedition vocabulary, lightly:** base camp (new project), route (pipeline), checkpoint (step), summit (export). Do not overdo it in errors — errors should be plain and actionable.
- **Formats:** dates `Dec 4, 2026`; times `3:45 PM`; numbers `1,250`; durations `2m 30s`; units imperial only where it matters to creators (none so far).

## 5. Logo

- Mark: two overlapping peaks on a Basalt rounded tile; the taller peak has a Summit Orange apex, the shorter one is Glacier Teal (the "terra").
- Files: `extension/icons/logo.svg` (mark), `docs/brand/wordmark.svg` (mark + "ApexTerra" wordmark). PNG icons (`icon-16/32/48/128.png`) are generated from the same geometry by `scripts/make-icons.py`.
- Clear space: at least 25% of the mark's width on every side. Minimum size: 16 px (mark only).

## 6. Default scene-style presets for US niches

These are the default image styles offered per niche. Each prompt is appended to the per-scene prompt sent to the Canvas image generator. The same list lives in code at `extension/lib/style-presets.js`.

| ID | Niche | Style prompt |
| :--- | :--- | :--- |
| `true-crime` | True crime | Moody documentary photography, desaturated teal-and-amber grade, overcast light, shallow depth of field, case-file details (evidence tags, police tape out of focus, old polaroids), cinematic 35mm grain, no gore, no identifiable real victims. |
| `finance` | Personal finance & investing | Clean modern editorial illustration, flat vector shapes with soft gradients, navy and emerald palette with gold accents, charts, coins and city skyline motifs, bright even lighting, uncluttered composition, magazine infographic feel. |
| `history` | History | Painterly historical illustration in the style of a museum oil painting, rich warm earth tones, dramatic chiaroscuro lighting, period-accurate clothing, architecture and props, subtle canvas texture, epic wide framing. |
| `motivation` | Motivation & self-improvement | Cinematic golden-hour photography, lone figure silhouetted against vast landscapes (mountain ridges, city rooftops, empty roads), strong rim light, lens flare, high contrast, inspiring upward camera angles, film color grade. |
| `horror` | Horror stories | Dark atmospheric horror illustration, cold blue-green shadows with a single warm light source, fog, deep negative space, unsettling but not graphic, analog VHS grain and vignette, suspense over gore. |
| `kids` | Kids stories | Bright friendly children's picture-book illustration, soft rounded shapes, warm pastel palette, gentle textured gouache look, expressive cute characters with big eyes, cozy safe settings, no scary elements. |

All presets carry the shared negative guidance: *no text, no captions, no watermarks, no logos, no extra limbs.*
