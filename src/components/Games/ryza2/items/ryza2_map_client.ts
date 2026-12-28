import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Area, Marker } from './ryza2_map_data';
import { MAP_SIZE, STAR_SVG } from './ryza2_map_data';
import { bindTrackedMarker } from '@app/utils/map_client';

// Each coordinate is already a pixel on the 800 x 800 map texture.
// Leaflet's y axis points up, so z is negated.
const BOUNDS = L.latLngBounds([-MAP_SIZE, 0], [0, MAP_SIZE]);

// tool (lower case) -> <symbol id> in the spritesheet. Tools not listed are
// drawn as a plain dot, so the map works before every icon exists.
const SPRITESHEET = '/spritesheets/ryza2.svg?v=1';
const TOOL_ICONS: Record<string, string> = {
  axe: 'tool-axe',
  flamerod: 'tool-bomb-rod',
  net: 'tool-bug-net',
  fish: 'tool-fishing-rod',
  hand: 'tool-gather',
  rod: 'tool-staff',
  sickle: 'tool-sickle',
  dig: 'race-weasel-king',
};

const instances = new Map<HTMLDivElement, L.Map>();

// Tool names come from game data, so only let safe characters into a class.
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

function makeIcon(d: Marker) {
  const tool = d.tool?.toLowerCase();
  const symbol = tool ? TOOL_ICONS[tool] : undefined;
  const body = symbol
    ? `<svg class="bw-map-marker-icon" aria-hidden="true"><use href="${SPRITESHEET}#${symbol}"></use></svg>`
    : '<span class="bw-map-marker-dot"></span>';
  const stars = d.rank ? `<span class="r2-stars">${STAR_SVG.repeat(d.rank)}</span>` : '';
  return L.divIcon({
    className: ['bw-map-marker', 'r2-marker', tool && `tool-${slug(tool)}`, d.rank && `rank-${d.rank}`]
      .filter(Boolean)
      .join(' '),
    iconSize: [28, 28], // Leaflet centres the icon on the point
    html: body + stars,
  });
}

function describe(d: Marker) {
  return [d.tool, d.rank && `rank ${d.rank}`].filter(Boolean).join(', ');
}

export function initMap(el: HTMLDivElement) {
  if (!el || instances.has(el)) return;

  const areas: Area[] = JSON.parse(el.dataset.areas!);
  const tracker = el.dataset.tracker === 'true';
  const wrapper = el.closest('.r2-map-wrapper');
  const select = wrapper?.querySelector<HTMLSelectElement>('.r2-area');
  const foundEl = wrapper?.querySelector<HTMLElement>('[data-found]');
  const totalEl = wrapper?.querySelector('[data-total]');

  // Leaflet rebuilds marker elements, so "found" state has to live here.
  const found = new Map<string, Set<number>>();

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

  function marker(d: Marker, index: number, areaFound: Set<number>) {
    const m = L.marker([-d.z, d.x], {
      icon: makeIcon(d),
      title: describe(d) || undefined,
      interactive: tracker,
      keyboard: tracker,
    });
    if (tracker) {
      bindTrackedMarker(m, index, areaFound, foundEl);
    }
    return m;
  }

  function showArea(id?: string) {
    const area = areas.find((a) => a.id === id) ?? areas[0];
    const areaFound = found.get(area.id) ?? new Set<number>();
    found.set(area.id, areaFound);

    map.fitBounds(BOUNDS, { animate: false });
    layer?.remove();
    // Only the selected area's image is downloaded.
    layer = L.layerGroup([
      L.imageOverlay(area.image, BOUNDS, { alt: `Map of ${area.name}` }),
      ...area.points.map((d, i) => marker(d, i, areaFound)),
    ]).addTo(map);

    if (foundEl) foundEl.textContent = String(areaFound.size);
    if (totalEl) totalEl.textContent = String(area.points.length);
  }

  if (select) select.onchange = () => showArea(select.value);
  showArea(select?.value);
}

export function destroyMap() {
  instances.forEach((map) => map.remove());
  instances.clear();
}

document.querySelectorAll<HTMLDivElement>('.r2-map[data-areas]').forEach(initMap);
