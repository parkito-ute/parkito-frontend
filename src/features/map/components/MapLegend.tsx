
const LEGEND_ITEMS = [
  {
    label: 'Disponible',
    color: 'bg-green-600',
  },
  {
    label: 'Pocos cupos',
    color: 'bg-yellow-500',
  },
  {
    label: 'Lleno',
    color: 'bg-red-600',
  },
]

export default function MapLegend() {
  return (
    <div className="mt-4 rounded-xl bg-slate-800 p-4">
      <h3 className="mb-3 text-sm font-semibold text-white">
        Disponibilidad de parqueaderos
      </h3>

      <div className="flex flex-wrap gap-4">
        {LEGEND_ITEMS.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2"
          >
            <span
              aria-hidden="true"
              className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white font-bold text-white ${item.color}`}
            >
              P
            </span>

            <span className="text-sm text-slate-300">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Información simulada para pruebas de desarrollo.
      </p>
    </div>
  )
}
