// Default scene-style presets for US niches.
// Pure module: no DOM, no chrome.* — importable from Node for tests.
// Keep in sync with docs/BRAND.md section 6.

export const SHARED_NEGATIVE = 'No text, no captions, no watermarks, no logos, no extra limbs.';

export const NICHE_PRESETS = Object.freeze([
  {
    id: 'true-crime',
    label: 'True crime',
    prompt: 'Moody documentary photography, desaturated teal-and-amber grade, overcast light, shallow depth of field, case-file details (evidence tags, police tape out of focus, old polaroids), cinematic 35mm grain, no gore, no identifiable real victims.',
  },
  {
    id: 'finance',
    label: 'Personal finance & investing',
    prompt: 'Clean modern editorial illustration, flat vector shapes with soft gradients, navy and emerald palette with gold accents, charts, coins and city skyline motifs, bright even lighting, uncluttered composition, magazine infographic feel.',
  },
  {
    id: 'history',
    label: 'History',
    prompt: 'Painterly historical illustration in the style of a museum oil painting, rich warm earth tones, dramatic chiaroscuro lighting, period-accurate clothing, architecture and props, subtle canvas texture, epic wide framing.',
  },
  {
    id: 'motivation',
    label: 'Motivation & self-improvement',
    prompt: 'Cinematic golden-hour photography, lone figure silhouetted against vast landscapes (mountain ridges, city rooftops, empty roads), strong rim light, lens flare, high contrast, inspiring upward camera angles, film color grade.',
  },
  {
    id: 'horror',
    label: 'Horror stories',
    prompt: 'Dark atmospheric horror illustration, cold blue-green shadows with a single warm light source, fog, deep negative space, unsettling but not graphic, analog VHS grain and vignette, suspense over gore.',
  },
  {
    id: 'kids',
    label: 'Kids stories',
    prompt: "Bright friendly children's picture-book illustration, soft rounded shapes, warm pastel palette, gentle textured gouache look, expressive cute characters with big eyes, cozy safe settings, no scary elements.",
  },
]);

export function getPreset(id) {
  return NICHE_PRESETS.find((p) => p.id === id) || null;
}

export function buildStyleSuffix(id) {
  const p = getPreset(id);
  return p ? `${p.prompt} ${SHARED_NEGATIVE}` : SHARED_NEGATIVE;
}
