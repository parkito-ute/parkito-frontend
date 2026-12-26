import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

import {
  MAP_CENTER,
  MAP_ZOOM,
  MAP_MIN_ZOOM,
  MAP_MAX_ZOOM,
  MAP_TILE_URL,
  MAP_ATTRIBUTION,
} from '../config/map.config'

import { MOCK_PARKINGS } from '../data/parking.mock'
import { createParkingIcon } from '../config/map.icons'

export default function ParkingMap() {
  return (
    <div className="h-[400px] w-full overflow-hidden rounded-xl md:h-[500px]">
      <MapContainer
        center={MAP_CENTER}
        zoom={MAP_ZOOM}
        minZoom={MAP_MIN_ZOOM}
        maxZoom={MAP_MAX_ZOOM}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          url={MAP_TILE_URL}
          attribution={MAP_ATTRIBUTION}
        />

        {MOCK_PARKINGS.map((parking) => (
          <Marker
            key={parking.id}
            position={[parking.latitude, parking.longitude]}
            icon={createParkingIcon(parking.status)}
          >
            <Popup>
              <div className="min-w-40">
                <h3 className="text-base font-bold">
                  {parking.name}
                </h3>

                <p>Sector: {parking.sector}</p>

                <p>
                  Tarifa: ${parking.hourlyRate.toFixed(2)}/hora
                </p>

                <p>
                  Cupos: {parking.availableSpaces}/
                  {parking.totalSpaces}
                </p>

                <p className="font-semibold">
                  {parking.status === 'AVAILABLE'
                    ? 'Disponible'
                    : parking.status === 'LIMITED'
                      ? 'Pocos cupos'
                      : 'Lleno'}
                </p>

                <small>Datos de prueba</small>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
