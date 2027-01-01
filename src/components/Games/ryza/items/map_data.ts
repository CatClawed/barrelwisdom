import type { itemCoordinatesSchema } from '@app/_content/schemas/ryza1_schema';
import type { z } from 'astro/zod';

export interface Marker {
  x: number;
  z: number;
  tool?: string;
  unique?: 'night';
}

export interface Area {
  id: string;
  name: string;
  label: string;
  image: string;
  points: Marker[];
}

type ItemCoordinates = z.infer<typeof itemCoordinatesSchema>;

const IMAGE_BASE = '/games/ryza/maps';

// Ryza 1 map textures are 800 pixels square and use the same coordinate
// system as Ryza 2's maps.
export const MAP_SIZE = 800;

export function buildAreas(
  coordinates: ItemCoordinates[] | undefined,
  lang = 'en',
): Area[] {
  const areas = (coordinates ?? []).map((entry) => ({
    id: entry.map,
    name: entry.name[lang] || entry.name.en || entry.map,
    label: entry.area?.[lang] || entry.area?.en
      ? `${entry.area?.[lang] || entry.area?.en} - ${entry.name[lang] || entry.name.en || entry.map}`
      : entry.name[lang] || entry.name.en || entry.map,
    image: `${IMAGE_BASE}/${entry.map}.webp`,
    points: entry.positions.map((point) => ({
      x: point.x,
      z: point.z,
      tool: point.tool || undefined,
      unique: point.unique,
    })),
  }));

  return areas;
}
