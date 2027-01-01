import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Area, Marker } from './map_data';
import { MAP_SIZE } from './map_data';

const BOUNDS = L.latLngBounds([-MAP_SIZE, 0], [0, MAP_SIZE]);
const SPRITESHEET = '/spritesheets/ryza.svg?v=1';
const TOOL_ICONS: Record<string, string> = {
  axe: 'tool-axe',
  bomb_rod: 'tool-bomb-rod',
  fish: 'tool-fishing-rod',
  hammer: 'tool-hammer',
  hand: 'tool-gather',
  net: 'tool-bug-net',
  sickle: 'tool-sickle',
  staff: 'tool-staff',
};

const instances = new Map<HTMLDivElement, L.Map>();

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');

function makeIcon(point: Marker, isMonsterMap: boolean) {
  const tool = point.tool?.toLowerCase();
  const symbol = tool ? TOOL_ICONS[tool] : undefined;
  const uniqueSymbol = isMonsterMap && point.unique === 'night' ? 'moon' : undefined;
  const body = uniqueSymbol
    ? `<svg class="bw-map-marker-icon unique-marker-icon ${uniqueSymbol}-marker-icon" aria-hidden="true"><use href="/spritesheets/main.svg?v=1#${uniqueSymbol}"></use></svg>`
    : symbol
    ? `<svg class="bw-map-marker-icon" aria-hidden="true"><use href="${SPRITESHEET}#${symbol}"></use></svg>`
    : '<span class="bw-map-marker-dot"></span>';

  return L.divIcon({
    className: [
      'bw-map-marker',
      'ryza-marker',
      tool && `tool-${slug(tool)}`,
      point.unique && `unique-${point.unique}`,
    ]
      .filter(Boolean)
      .join(' '),
    iconSize: uniqueSymbol ? [24, 24] : isMonsterMap ? [14, 14] : [28, 28],
    html: body,
  });
}

export function initMap(el: HTMLDivElement) {
  if (!el || instances.has(el)) return;

  const areas: Area[] = JSON.parse(el.dataset.areas!);
  const isMonsterMap = el.dataset.markerMode === 'monster';
  const wrapper = el.closest('.ryza-map-wrapper');
  const select = wrapper?.querySelector<HTMLSelectElement>('.ryza-area');

  const map = L.map(el, {
    crs: L.CRS.Simple,
    attributionControl: false,
    minZoom: -2,
    maxZoom: 2,
    zoomSnap: 0.25,
    maxBounds: BOUNDS.pad(0.25),
  });
  instances.set(el, map);

  let layer: L.LayerGroup | undefined;

  function showArea(id?: string) {
    const area = areas.find((entry) => entry.id === id) ?? areas[0];
    if (!area) return;

    map.fitBounds(BOUNDS, { animate: false });
    layer?.remove();
    layer = L.layerGroup([
      L.imageOverlay(area.image, BOUNDS, { alt: `Map of ${area.name}` }),
      ...area.points.map((point) =>
        L.marker([-point.z, point.x], {
          icon: makeIcon(point, isMonsterMap),
          title: isMonsterMap ? point.unique : point.tool || undefined,
          alt: isMonsterMap
            ? point.unique
              ? `Monster location, ${point.unique}`
              : 'Monster location'
            : point.tool || 'Gathering location',
          interactive: false,
          keyboard: false,
        }),
      ),
    ]).addTo(map);
  }

  if (select) select.onchange = () => showArea(select.value);
  showArea(select?.value);
}

export function destroyMap() {
  instances.forEach((map) => map.remove());
  instances.clear();
}

document.querySelectorAll<HTMLDivElement>('.ryza-map[data-areas]').forEach(initMap);
