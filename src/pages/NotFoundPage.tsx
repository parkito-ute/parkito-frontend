import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-950 p-6 text-center">

      <h1 className="text-7xl font-bold text-emerald-400">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold text-white">
        Página no encontrada
      </h2>

      <p className="mt-2 text-slate-400">
        La página que buscas no existe.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-emerald-500 px-6 py-3 font-medium text-slate-950 hover:bg-emerald-400"
      >
        Volver al inicio
      </Link>

    </main>
  )
}

export default NotFoundPage