import ParkingMap from '../features/map/components/ParkingMap'
import MapLegend from '../features/map/components/MapLegend'
function MapPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        <header className="mb-6">
          <h1 className="text-4xl font-bold text-white">
            Park<span className="text-emerald-400">ito</span>
          </h1>

          <p className="mt-2 text-slate-400">
            Encuentra tu próximo parqueadero en Quito.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4">

          <h2 className="mb-1 text-xl font-semibold text-white">
            Mapa de parqueaderos
          </h2>

          <p className="mb-4 text-sm text-slate-400">
            Explora los diferentes sectores de la ciudad.
          </p>

          <ParkingMap />
          <MapLegend />

        </section>

        <footer className="mt-6 text-center text-xs text-slate-500">
          Parkito · Proyecto Integrador UTE
        </footer>

      </div>
    </main>
  )
}

export default MapPage
