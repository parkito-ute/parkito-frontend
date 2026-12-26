import { divIcon } from 'leaflet'
import type { ParkingStatus } from '../types/map.types'

const STATUS_COLORS: Record<ParkingStatus, string> = {
  AVAILABLE: '#16a34a',
  LIMITED: '#eab308',
  FULL: '#dc2626',
}

export function createParkingIcon(status: ParkingStatus) {
  return divIcon({
    className: 'parking-marker',
    html: `
      <div style="
        background-color: ${STATUS_COLORS[status]};
        width: 36px;
        height: 36px;
        border: 3px solid white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 20px;
        font-weight: bold;
        box-shadow: 0 3px 8px rgba(0,0,0,0.4);
      ">
        P
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  })
}
