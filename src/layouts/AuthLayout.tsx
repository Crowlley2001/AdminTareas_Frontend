import Logo from '@/components/Logo'
import { Outlet, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

export default function AuthLayout() {

  const location = useLocation()

  const showProfileInfo = location.pathname === '/auth/login'

  return (
    <div className="bg-gray-800 min-h-screen flex items-center justify-center">
      <div className="w-[450px]">

        <Logo />

        {showProfileInfo && (
          <div className="flex items-center gap-4 mt-6 mb-8">

            <div className="flex-1">
              <h2 className="text-white text-2xl font-bold">
                Administrador de Tareas
               
              </h2>

              <p className="text-gray-300 text-sm mt-1">
                Plataforma de administración y gestión de tareas que permite
                organizar proyectos, asignar actividades y realizar seguimiento
                del progreso de manera eficiente.
              </p>
            </div>

            <img
              src="/FOTO-PROFESIONAL.jpg"
              alt="Foto Profesional"
              className="w-36 h-36 rounded-full object-cover shadow-md"
            />
          </div>
        )}

        <ToastContainer
          pauseOnHover={false}
          pauseOnFocusLoss={false}
        />

        <Outlet />

      </div>
    </div>
  )
}