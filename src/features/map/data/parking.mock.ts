import type { ParkingMarker } from '../types/map.types'

export const MOCK_PARKINGS: ParkingMarker[] = [
  {
    id: 1,
    name: 'Parqueadero La Carolina',
    sector: 'Iñaquito',
    latitude: -0.1858,
    longitude: -78.4842,
    hourlyRate: 1.00,
    availableSpaces: 12,
    totalSpaces: 20,
    status: 'AVAILABLE',
  },
  {
    id: 2,
    name: 'Parqueadero La Mariscal',
    sector: 'La Mariscal',
    latitude: -0.2028,
    longitude: -78.4908,
    hourlyRate: 0.75,
    availableSpaces: 2,
    totalSpaces: 15,
    status: 'LIMITED',
  },
  {
    id: 3,
    name: 'Parqueadero Centro Histórico',
    sector: 'Centro Histórico',
    latitude: -0.2201,
    longitude: -78.5123,
    hourlyRate: 0.50,
    availableSpaces: 0,
    totalSpaces: 10,
    status: 'FULL',
  },
]
