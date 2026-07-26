# UpTask — Administrador de Tareas

Aplicación web full stack para organizar proyectos, administrar tareas y colaborar con equipos de trabajo. Desarrollada con el stack MERN y TypeScript como proyecto para mi portafolio profesional.

[Ver aplicación en producción](https://admin-tareas-frontend-two.vercel.app)

## Descripción

UpTask permite centralizar la gestión de proyectos desde una interfaz moderna y adaptable. Cada usuario puede crear proyectos, organizar sus tareas, actualizar su progreso, agregar colaboradores y registrar notas.

El frontend consume una API REST propia desarrollada con Node.js, Express, TypeScript y MongoDB. El código del backend se mantiene en un repositorio privado.

## Funcionalidades

- Registro, confirmación e inicio de sesión de usuarios.
- Recuperación y actualización de contraseña.
- Edición del perfil del usuario.
- Creación, consulta, edición y eliminación de proyectos.
- Creación y administración de tareas.
- Actualización del estado de las tareas.
- Organización visual de tareas mediante arrastrar y soltar.
- Búsqueda y administración de colaboradores por correo electrónico.
- Creación y eliminación de notas en las tareas.
- Validación de formularios y mensajes de error.
- Protección de páginas y acciones mediante autenticación.
- Interfaz responsive para computadoras y dispositivos móviles.

## Tecnologías utilizadas

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- TanStack Query
- Axios
- React Hook Form
- Zod
- Tailwind CSS
- Headless UI
- Heroicons
- dnd kit
- React Toastify

### Backend y servicios

- Node.js
- Express
- TypeScript
- MongoDB Atlas
- Mongoose
- JSON Web Tokens
- bcrypt
- Nodemailer
- Mailtrap
- Express Validator
- CORS

### Despliegue

- Frontend: Vercel
- API REST: Vercel Functions
- Base de datos: MongoDB Atlas
- Control de versiones: Git y GitHub

## Arquitectura

El proyecto está dividido en dos aplicaciones:

- **Frontend público:** interfaz construida con React y TypeScript.
- **Backend privado:** API REST con autenticación, validaciones y acceso a MongoDB.

El frontend se comunica con la API mediante solicitudes HTTP realizadas con Axios. TanStack Query administra el estado del servidor, la caché y la actualización de los datos.

## Instalación local

### Requisitos

- Node.js
- npm
- Acceso a una instancia del backend

### Pasos

1. Clona este repositorio:

```bash
git clone https://github.com/Crowlley2001/AdminTareas_Frontend.git
```

2. Entra en el proyecto:

```bash
cd AdminTareas_Frontend
```

3. Instala las dependencias:

```bash
npm install
```

4. Crea un archivo `.env.local` en la raíz:

```env
VITE_API_URL=http://localhost:4500/api
```

5. Inicia el servidor de desarrollo:

```bash
npm run dev
```

## Scripts disponibles

```bash
npm run dev
```

Inicia el entorno de desarrollo.

```bash
npm run build
```

Comprueba TypeScript y genera la versión de producción.

```bash
npm run lint
```

Analiza el código con ESLint.

```bash
npm run preview
```

Ejecuta localmente la compilación de producción.

## Variable de entorno

| Variable | Descripción |
| --- | --- |
| `VITE_API_URL` | URL base de la API REST |

> El archivo con variables de entorno no debe subirse al repositorio. No publiques contraseñas, tokens ni cadenas privadas de conexión.

## API

La API proporciona recursos para:

- Autenticación y perfil.
- Confirmación de cuentas y recuperación de contraseñas.
- Proyectos.
- Tareas y estados.
- Equipos y colaboradores.
- Notas.

La URL y el código fuente privado del backend no contienen credenciales públicas dentro de este repositorio.

## Estado del proyecto

Aplicación funcional y desplegada en producción. Continuaré incorporando mejoras de experiencia de usuario, rendimiento, accesibilidad y pruebas automatizadas.

## Autor

**Daniel Estrada**

- GitHub: [@Crowlley2001](https://github.com/Crowlley2001)
- Demo: [UpTask en Vercel](https://admin-tareas-frontend-two.vercel.app)

## Licencia

Proyecto desarrollado con fines educativos y de portafolio.
