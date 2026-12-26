import type { LatLngTuple } from 'leaflet'

// Initial coordinates: Quito, Ecuador
export const MAP_CENTER: LatLngTuple = [-0.1807, -78.4678]

// Zoom configuration
export const MAP_ZOOM = 13
export const MAP_MIN_ZOOM = 10
export const MAP_MAX_ZOOM = 19

// OpenStreetMap tile configuration
export const MAP_TILE_URL =
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png'

export const MAP_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
