import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapPoint {
  x: number;
  z: number;
  label?: number;
}

const WIDTH = 136; // 8704 / 128 * 2
const HEIGHT = 56; // -3584 / 8704 * 136
const BOUNDS: L.LatLngBoundsExpression = [
  [-HEIGHT, 0],
  [0, WIDTH],
];

const SPRITESHEET = '/spritesheets/yumia.svg?v=1';
const LABEL_ICONS: Record<number, { symbol: string; white?: boolean }> = {
  4: { symbol: 'chest', white: true },
  5: { symbol: 'chest', white: true },
  6: { symbol: 'chest', white: true },
  8: { symbol: 'building' },
  9: { symbol: 'fish', white: true },
  10: { symbol: 'campsite' },
  13: { symbol: 'shop' },
  16: { symbol: 'animal' },
  17: { symbol: 'npc', white: true },
};

const instances = new Map<HTMLDivElement, L.Map>();

function makeIcon(d: MapPoint, tracker: boolean) {
  const entry = tracker
    ? d.label
      ? LABEL_ICONS[4]
      : undefined
    : d.label !== undefined
      ? LABEL_ICONS[d.label]
      : undefined;

  if (!entry) {
    return L.divIcon({
      html: '<div class="circle"></div>',
      className: 'a26-marker',
    });
  }

  return L.divIcon({
    html: `<svg class="map-icon${entry.white ? ' white-icon' : ''}"><use href="${SPRITESHEET}#${entry.symbol}"></use></svg>`,
    className: 'a26-marker',
  });
}

export function initMap(el: HTMLDivElement) {
  if (!el || instances.has(el)) return;

  const tracker = el.dataset.tracker === 'true';
  const data: MapPoint[] = JSON.parse(el.dataset.points ?? '[]');
  const countEl = el.closest('.a26-map-wrapper')?.querySelector('[data-found]');
  const found = new Set<number>();

  const map = L.map(el, {
    center: [-HEIGHT / 2, WIDTH / 2],
    zoom: 3,
    crs: L.CRS.Simple,
    infinite: false,
    attributionControl: false,
  });
  instances.set(el, map);

  L.tileLayer('/games/yumia/maps/{z}/{x}/{y}.png', {
    tms: true,
    tileSize: 256,
    maxZoom: 6,
    minZoom: 3,
    bounds: BOUNDS,
  }).addTo(map);

  map.setMaxBounds(BOUNDS);

  if (data[0]) {
    map.setView([-HEIGHT * data[0].z, WIDTH * data[0].x]);
  }

  data.forEach((d, index) => {
    const marker = L.marker([-HEIGHT * d.z, WIDTH * d.x], {
      icon: makeIcon(d, tracker),
    }).addTo(map);

    if (tracker) {
      const paint = () =>
        marker.getElement()?.classList.toggle('is-found', found.has(index));
      marker.on('add', paint);
      marker.on('click', () => {
        if (!found.delete(index)) found.add(index);
        paint();
        if (countEl) countEl.textContent = String(found.size);
      });
    }
  });
}

export function destroyMap() {
  instances.forEach((map) => map.remove());
  instances.clear();
}

document.querySelectorAll<HTMLDivElement>('.a26-map[data-points]').forEach(initMap);
