import { staticFile } from "remotion";

/**
 * Narration timing. Each beat lasts exactly as long as its spoken line, plus a
 * lead-in and a breath, so the voice is never cut by a transition and two
 * lines never overlap.
 */

/** Held before the line starts: the width of the incoming slide. */
export const VO_LEAD = 20;
/** Breath after the line, before the next beat begins. */
export const VO_TAIL = 9;

const FPS = 30;

/** Measured length of each synthesized line, in seconds. */
const spoken: Record<string, number> = {
  "dia1-hook": 3.464,
  "dia1-problema": 6.753,
  "dia1-numero": 8.728,
  "dia1-virada": 3.885,
  "dia1-cta": 2.368,
  "dia2-hook": 5.397,
  "dia2-problema": 7.71,
  "dia2-linha": 12.819,
  "dia2-curva": 7.782,
  "dia2-cta": 4.532,
  "dia3-hook": 4.16,
  "dia3-problema": 7.728,
  "dia3-funil": 4.016,
  "dia3-virada": 3.903,
  "dia3-cta": 2.927,
  "dia4-hook": 6.564,
  "dia4-problema": 8.289,
  "dia4-comparacao": 12.616,
  "dia4-cta": 6.02,
  "dia5-hook": 3.332,
  "dia5-checklist": 14.698,
  "dia5-virada": 4.181,
  "dia5-cta": 2.49,
  "dia6-hook": 4.333,
  "dia6-linha": 11.189,
  "dia6-virada": 5.532,
  "dia6-cta": 3.819,
  "dia7-hook": 4.665,
  "dia7-painel": 12.915,
  "dia7-virada": 4.557,
  "dia7-cta": 3.456,
};

/** Scene length that fits the line named by `key`. */
export const beat = (key: string) =>
  VO_LEAD + Math.ceil(spoken[key] * FPS) + VO_TAIL;

export const vo = (key: string) => staticFile(`vo/${key}.mp3`);
