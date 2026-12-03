import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Area, Marker } from './ryza2_map_data';
import { MAP_SIZE } from './ryza2_map_data';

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

const STAR =
  '<svg class="r2-star" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 .4l1.4 3.2 3.4.3-2.6 2.3.8 3.4L5 7.8 2 9.6l.8-3.4L.2 3.9l3.4-.3z"/></svg>';

const instances = new Map<HTMLDivElement, L.Map>();

// Tool names come from game data, so only let safe characters into a class.
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

function makeIcon(d: Marker) {
  const tool = d.tool?.toLowerCase();
  const symbol = tool ? TOOL_ICONS[tool] : undefined;
  const body = symbol
    ? `<svg class="r2-glyph" aria-hidden="true"><use href="${SPRITESHEET}#${symbol}"></use></svg>`
    : '<span class="r2-dot"></span>';
  const stars = d.rank ? `<span class="r2-stars">${STAR.repeat(d.rank)}</span>` : '';
  return L.divIcon({
    className: ['r2-marker', tool && `tool-${slug(tool)}`, d.rank && `rank-${d.rank}`]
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
  const foundEl = wrapper?.querySelector('[data-found]');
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
      const paint = () => m.getElement()?.classList.toggle('is-found', areaFound.has(index));
      m.on('add', paint);
      m.on('click', () => {
        if (!areaFound.delete(index)) areaFound.add(index);
        paint();
        if (foundEl) foundEl.textContent = String(areaFound.size);
      });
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
(window as any).initMap = initMap;
(window as any).destroyMap = destroyMap;