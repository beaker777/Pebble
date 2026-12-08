import type { CollectionEntry } from 'astro:content';

export const MIN_DEPTH_RATIO = 0.088; // ~47.5px at 540px hero height (slim empty monograph)
export const MAX_DEPTH_RATIO = 0.168; // ~90.7px at 540px hero height (thick flagship hardcover)

/**
 * Compute physical book spine/page-block depth ratio from both note count and
 * total Markdown content characters. Uses a smooth concave curve so adding the
 * first 5–20 notes visibly thickens a slim book while heavy volumes settle into
 * a handsome, realistic hardcover maximum.
 */
export function computeBookDepthRatio(noteCount: number, totalChars: number): number {
  if (noteCount <= 0 && totalChars <= 0) return MIN_DEPTH_RATIO;
  const weight = noteCount + totalChars / 900;
  const t = Math.min(1, Math.pow(weight / 85, 0.78));
  return Number((MIN_DEPTH_RATIO + (MAX_DEPTH_RATIO - MIN_DEPTH_RATIO) * t).toFixed(4));
}

export interface VolumeContentStats {
  count: number;
  chars: number;
  depthRatio: number;
}

export function computeVolumeStatsMap(
  allNotes: CollectionEntry<'notes'>[]
): Record<string, VolumeContentStats> {
  const agg: Record<string, { count: number; chars: number }> = {};

  for (const note of allNotes) {
    const vol = note.data.volume;
    if (!agg[vol]) agg[vol] = { count: 0, chars: 0 };
    agg[vol].count += 1;
    agg[vol].chars += (note.body ?? '').trim().length;
  }

  const result: Record<string, VolumeContentStats> = {};
  for (const [vol, { count, chars }] of Object.entries(agg)) {
    result[vol] = {
      count,
      chars,
      depthRatio: computeBookDepthRatio(count, chars),
    };
  }
  return result;
}
