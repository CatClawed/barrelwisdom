declare module 'leaflet' {
  export type LatLngExpression = [number, number];
  export type LatLngBoundsExpression = [LatLngExpression, LatLngExpression];

  export interface LatLngBounds {
    pad(bufferRatio: number): LatLngBounds;
  }

  export interface Map {
    setMaxBounds(bounds: LatLngBoundsExpression | LatLngBounds): this;
    setView(center: LatLngExpression): this;
    fitBounds(bounds: LatLngBoundsExpression | LatLngBounds, options?: { animate?: boolean }): this;
    remove(): this;
  }

  export interface Layer {
    addTo(map: Map): this;
  }

  export interface Marker extends Layer {
    getElement(): HTMLElement | undefined;
    on(event: string, handler: () => void): this;
  }

  export interface LayerGroup extends Layer {
    remove(): this;
  }

  export const CRS: { Simple: unknown };
  export function map(element: HTMLElement, options?: Record<string, unknown>): Map;
  export function marker(position: LatLngExpression, options?: Record<string, unknown>): Marker;
  export function divIcon(options: {
    html: string;
    className?: string;
    iconSize?: [number, number];
  }): unknown;
  export function tileLayer(url: string, options?: Record<string, unknown>): Layer;
  export function imageOverlay(
    image: string,
    bounds: LatLngBoundsExpression | LatLngBounds,
    options?: { alt?: string },
  ): Layer;
  export function layerGroup(layers: Layer[]): LayerGroup;
  export function latLngBounds(
    corner1: LatLngExpression,
    corner2: LatLngExpression,
  ): LatLngBounds;
}
