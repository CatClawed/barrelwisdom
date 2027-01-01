import type { itemCoordinatesSchema } from '@app/_content/schemas/ryza2_schema';
import type { z } from 'astro/zod';

export interface Marker {
  x: number;
  z: number;
  tool?: string;
  rank?: number;
}

export interface Area {
  id: string;
  name: string;
  label: string;
  image: string;
  points: Marker[];
}

type ItemCoordinates = z.infer<typeof itemCoordinatesSchema>;

export const IMAGE_BASE = '/games/ryza2/maps';

// 800 px square map textures, with each coordinate as one image pixel.
export const MAP_SIZE = 800;

export const STAR_SVG =
  '<svg class="r2-star" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 .4l1.4 3.2 3.4.3-2.6 2.3.8 3.4L5 7.8 2 9.6l.8-3.4L.2 3.9l3.4-.3z"/></svg>';

// The dump's index is zero-based: 0, 1, 2 are ranks 1, 2, 3.
export const RANK_OFFSET = 1;
const MAX_RANK = 3;

/** Turn an item's coordinates into the areas drawn by the Leaflet map. */
export function buildAreas(
  coordinates: ItemCoordinates[] | undefined,
  lang = 'en',
  imageBase = IMAGE_BASE,
): Area[] {
  const areas = (coordinates ?? []).map((entry) => ({
    id: entry.map,
    name: entry.name[lang] || entry.name.en || entry.map,
    label: entry.area?.[lang] || entry.area?.en
      ? `${entry.area?.[lang] || entry.area?.en} - ${entry.name[lang] || entry.name.en || entry.map}`
      : entry.name[lang] || entry.name.en || entry.map,
    image: `${imageBase}/${entry.map}.webp`,
    points: entry.positions.map((point) => {
      const rank = point.index === undefined
        ? undefined
        : point.index + RANK_OFFSET;
      const validRank = rank !== undefined && rank >= 1 && rank <= MAX_RANK;

      if (rank !== undefined && !validRank) {
        console.warn(`[ryza2 map] map "${entry.map}": index ${point.index} is not a rank 1-${MAX_RANK}`);
      }

      return {
        x: point.x,
        z: point.z,
        tool: point.tool || undefined,
        rank: validRank ? rank : undefined,
      };
    }),
  }));

  return areas;
}
