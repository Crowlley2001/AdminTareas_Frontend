import Logo from '@/components/Logo'

export default function LoadingScreen() {
  return (
    <main
      className="min-h-screen bg-slate-900 flex items-center justify-center px-6"
      role="status"
      aria-live="polite"
      aria-label="Cargando UpTask"
    >
      <div className="w-full max-w-md text-center">
        <div className="mx-auto w-72 sm:w-80 animate-pulse">
          <Logo />
        </div>

        <p className="mt-10 text-xl font-bold text-white">
          Administrador de Tareas
        </p>

        <p className="mt-2 text-sm text-slate-300">
          Preparando tus proyectos…
        </p>

        <div className="mx-auto mt-7 h-10 w-10 animate-spin rounded-full border-4 border-purple-400/30 border-t-purple-500" />
      </div>
    </main>
  )
}
