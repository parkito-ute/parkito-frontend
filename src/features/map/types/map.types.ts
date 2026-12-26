export type ParkingStatus =
  | 'AVAILABLE'
  | 'LIMITED'
  | 'FULL'

export interface ParkingMarker {
  id: number
  name: string
  sector: string
  latitude: number
  longitude: number
  hourlyRate: number
  availableSpaces: number
  totalSpaces: number
  status: ParkingStatus
}
