import type * as L from 'leaflet';

export function bindTrackedMarker(
  marker: L.Marker,
  index: number,
  found: Set<number>,
  foundCount: HTMLElement | null | undefined,
) {
  const paint = () =>
    marker.getElement()?.classList.toggle('is-found', found.has(index));

  marker.on('add', paint);
  marker.on('click', () => {
    if (!found.delete(index)) found.add(index);
    paint();
    if (foundCount) foundCount.textContent = String(found.size);
  });
}
