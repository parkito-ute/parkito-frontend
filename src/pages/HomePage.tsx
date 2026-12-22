import { useEffect, useState } from 'react'
import { getApiStatus } from '../services/api.service'
import type { ApiStatus } from '../types/api.types'

function HomePage() {
  const [apiStatus, setApiStatus] = useState<ApiStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getApiStatus(controller.signal)
      .then((data) => {
        setApiStatus(data)
        setLoading(false)
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError(true)
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center shadow-xl">

        <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
          Entorno de desarrollo
        </span>

        <h1 className="mt-6 text-5xl font-bold text-white">
          Park<span className="text-emerald-400">ito</span>
        </h1>

        <p className="mt-4 text-lg text-slate-400">
          Encuentra tu próximo parqueadero.
        </p>

        <div className="mt-8 rounded-xl bg-slate-800 p-4">
          <p className="font-medium text-emerald-400">
            Frontend configurado correctamente
          </p>

          <p className="mt-2 text-sm text-slate-400">
            React + TypeScript + Vite + Tailwind CSS
          </p>
        </div>

        <div className="mt-4 rounded-xl bg-slate-800 p-4" aria-live="polite">

          {loading && (
            <p className="font-medium text-yellow-400">
              Conectando con Parkito API...
            </p>
          )}

          {error && (
            <>
              <p className="font-medium text-red-400">
                Backend desconectado
              </p>
              <p className="mt-2 text-sm text-slate-400">
                No se pudo establecer conexión con la API.
              </p>
            </>
          )}

          {apiStatus && (
            <>
              <p className="font-medium text-emerald-400">
                Backend conectado correctamente
              </p>

              <p className="mt-2 text-sm text-slate-300">
                {apiStatus.message}
              </p>

              <p className="mt-2 text-xs text-slate-400">
                {apiStatus.name} · v{apiStatus.version}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Estado: {apiStatus.status}
              </p>
            </>
          )}

        </div>

        <footer className="mt-8 text-xs text-slate-500">
          Parkito · Proyecto Integrador UTE
        </footer>

      </div>
    </main>
  )
}

export default HomePage