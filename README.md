
# Parkito — Frontend

![Status](https://img.shields.io/badge/Estado-En_desarrollo-orange)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=node.js)
![Vitest](https://img.shields.io/badge/Testing-Vitest-6E9F18?logo=vitest)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)

## Descripción

Parkito es una plataforma orientada a facilitar la búsqueda y localización de parqueaderos, ofreciendo información útil para los conductores y herramientas de gestión para los propietarios.

Este repositorio contiene la interfaz de usuario, la navegación, los componentes visuales y la comunicación con la API REST del sistema.

El frontend está desarrollado mediante React y TypeScript, utilizando una arquitectura modular que facilita el mantenimiento, la escalabilidad y el trabajo colaborativo.

## Funcionalidades previstas

### Conductores

- Registro e inicio de sesión.
- Búsqueda de parqueaderos.
- Filtrado de parqueaderos por sector.
- Visualización de parqueaderos mediante mapas.
- Consulta de tarifas y horarios.
- Consulta de disponibilidad.
- Visualización de información detallada de parqueaderos.
- Gestión del perfil de usuario.

### Propietarios

- Registro de parqueaderos.
- Administración de información de parqueaderos.
- Gestión de tarifas y horarios.
- Actualización de disponibilidad.
- Panel de administración.

### Características generales

- Diseño adaptable a dispositivos móviles.
- Navegación intuitiva.
- Comunicación mediante API REST.
- Manejo de errores de conexión.
- Validación de datos.
- Arquitectura modular.
- Pruebas automatizadas.

## Tecnologías utilizadas

| Tecnología | Versión | Propósito |
|---|---|---|
| Node.js | 24.24.0 | Entorno de ejecución |
| npm | 11.21.3 | Gestión de dependencias |
| React | 19.3.1 | Desarrollo de interfaces |
| TypeScript | 6.0.3 | Lenguaje con tipado estático |
| Vite | 8.4.4 | Desarrollo y compilación |
| Tailwind CSS | 4.3.5 | Estilos y diseño adaptable |
| React Router DOM | 7.18.8 | Navegación |
| ESLint | 10.17.0 | Calidad del código |
| Vitest | 5.1.2 | Pruebas automatizadas |
| React Testing Library | 16.3.3 | Pruebas de componentes |
| Git y GitHub | — | Control de versiones |

## Arquitectura general

```mermaid
flowchart TD
    U[Usuario] --> F[Frontend React]
    F --> S[Servicios HTTP]
    S --> A[API REST NestJS]
    A --> P[(PostgreSQL)]
    A --> M[(MongoDB)]
```

La comunicación entre el frontend y el backend se realiza mediante peticiones HTTP y respuestas en formato JSON.

Las bases de datos forman parte de la arquitectura prevista y serán integradas desde el backend.

## Estructura del proyecto

```text
parkito-frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── config/
│   │   └── api.config.ts
│   ├── features/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── availability/
│   │   ├── map/
│   │   ├── parkings/
│   │   ├── rates/
│   │   ├── search/
│   │   └── users/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── HomePage.test.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── NotFoundPage.test.tsx
│   ├── routes/
│   │   └── AppRouter.tsx
│   ├── services/
│   │   └── api.service.ts
│   ├── test/
│   │   └── setup.ts
│   ├── types/
│   │   └── api.types.ts
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── .nvmrc
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Organización de directorios

| Directorio | Responsabilidad |
|---|---|
| `assets` | Imágenes, iconos y recursos estáticos |
| `components` | Componentes reutilizables |
| `config` | Configuraciones generales |
| `features` | Funcionalidades organizadas por módulos |
| `hooks` | Hooks personalizados de React |
| `layouts` | Estructuras generales de las interfaces |
| `pages` | Páginas principales del sistema |
| `routes` | Configuración de navegación |
| `services` | Comunicación con la API REST |
| `test` | Configuración de pruebas |
| `types` | Interfaces y tipos de TypeScript |
| `utils` | Funciones auxiliares |

## Requisitos previos

Antes de ejecutar el proyecto se requiere:

- Git.
- Node.js 24.x.
- npm 11.x.
- NVM recomendado para administrar versiones de Node.js.
- Acceso al repositorio de GitHub.
- Backend de Parkito para comprobar la integración completa.

## Instalación

### 1. Clonar el repositorio

```bash
git clone git@github.com:parkito-ute/parkito-frontend.git
cd parkito-frontend
```

### 2. Actualizar la rama de desarrollo

```bash
git switch develop
git pull origin develop
```

### 3. Configurar Node.js

Si se utiliza NVM:

```bash
nvm install
nvm use
```

Verificar las versiones:

```bash
node -v
npm -v
```

### 4. Instalar las dependencias

```bash
npm ci
```

Se recomienda utilizar `npm ci` para mantener las versiones registradas en `package-lock.json`.

### 5. Configurar las variables de entorno

En Linux o macOS:

```bash
cp .env.example .env
```

En PowerShell:

```powershell
Copy-Item .env.example .env
```

Contenido del archivo `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Las variables que comienzan con `VITE_` son accesibles desde el navegador. No deben contener contraseñas, tokens privados ni credenciales de bases de datos.

El archivo `.env` no debe subirse al repositorio.

## Ejecución del proyecto

### Entorno de desarrollo

```bash
npm run dev
```

Dirección del frontend:

http://localhost:5173

### Compilación para producción

```bash
npm run build
```

Los archivos compilados se generan en el directorio `dist/`.

### Visualizar la compilación

```bash
npm run preview
```

## Integración con el backend

El frontend consume la API REST desarrollada con NestJS.

| Servicio | Dirección |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000 |
| API REST | http://localhost:3000/api |

Para comprobar la integración, ejecutar ambos proyectos en terminales independientes.

### Terminal del backend

```bash
cd parkito-backend
npm run start:dev
```

### Terminal del frontend

```bash
cd parkito-frontend
npm run dev
```

Los comandos deben ejecutarse desde la carpeta que contiene ambos repositorios o utilizando sus rutas correspondientes.

### Endpoint inicial

```http
GET /api
```

Respuesta esperada:

```json
{
  "name": "Parkito API",
  "version": "1.0.0",
  "status": "online",
  "message": "Bienvenido a la API de Parkito"
}
```

La pantalla inicial permite comprobar los siguientes estados al cargar la página:

- Conectando con Parkito API.
- Backend conectado correctamente.
- Backend desconectado.

La comunicación HTTP se realiza mediante la función nativa `fetch`.

## Rutas disponibles

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | HomePage | Página inicial |
| `*` | NotFoundPage | Página para rutas inexistentes |

## Pruebas automatizadas

El proyecto utiliza Vitest, jsdom y React Testing Library.

### Ejecutar todas las pruebas

```bash
npm run test
```

### Ejecutar pruebas en modo observación

```bash
npm run test:watch
```

### Interfaz gráfica de pruebas

```bash
npm run test:ui
```

### Pruebas implementadas

| Componente | Prueba |
|---|---|
| HomePage | Renderización de la página principal |
| HomePage | Estado de carga |
| HomePage | Conexión exitosa simulada |
| HomePage | Manejo de errores de conexión |
| NotFoundPage | Renderización de la página 404 |
| NotFoundPage | Navegación de regreso al inicio |

Estado al finalizar la configuración inicial:

- Archivos de pruebas: 2.
- Pruebas implementadas: 6.
- Pruebas aprobadas: 6.
- Tasa de éxito: 100%.

Las pruebas de componentes utilizan respuestas simuladas de la API, por lo que no requieren que el backend esté ejecutándose.

## Calidad y seguridad del código

### Verificar el código

```bash
npm run lint
```

### Auditoría de dependencias

```bash
npm audit
```

### Auditoría de dependencias de producción

```bash
npm audit --omit=dev
```

Antes de crear un Pull Request se recomienda ejecutar:

```bash
npm run test
npm run lint
npm run build
npm audit
```

Al finalizar la configuración inicial no se detectaron vulnerabilidades mediante npm audit.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Iniciar el servidor de desarrollo |
| `npm run build` | Compilar el proyecto |
| `npm run preview` | Visualizar la compilación |
| `npm run lint` | Verificar la calidad del código |
| `npm run test` | Ejecutar pruebas automatizadas |
| `npm run test:watch` | Ejecutar pruebas al detectar cambios |
| `npm run test:ui` | Abrir la interfaz gráfica de Vitest |

## Organización de ramas

| Rama | Propósito |
|---|---|
| `main` | Versión estable del sistema |
| `develop` | Integración de funcionalidades |
| `FEATURE-*` | Desarrollo de funcionalidades |
| `FIX-*` | Corrección de errores |

No se deben realizar cambios directamente sobre `main` o `develop`.

## Convenciones de nomenclatura

Cada actividad debe desarrollarse en una rama independiente, utilizando el identificador correspondiente a la tarea asignada.

### Ramas

```text
TIPO-JIRA-XX-DESCRIPCION-CORTA
```

Ejemplo:

```text
FEATURE-JIRA-01-FRONTEND-LAYOUT
```

### Commits

```text
tipo(JIRA-XX): descripción breve
```

Ejemplo:

```text
feat(JIRA-01): implement main frontend layout
```

### Pull Requests

```text
TIPO-JIRA-XX: descripción breve
```

Ejemplo:

```text
FEATURE-JIRA-01: implement main frontend layout
```

Los identificadores utilizados como ejemplo deben reemplazarse por los correspondientes a cada actividad.

## Flujo de trabajo colaborativo

### 1. Actualizar develop

```bash
git switch develop
git pull origin develop
```

### 2. Crear una rama de trabajo

```bash
git switch -c FEATURE-JIRA-XX-DESCRIPCION
```

### 3. Desarrollar y verificar los cambios

```bash
npm run test
npm run lint
npm run build
```

### 4. Registrar los cambios

```bash
git add .
git commit -m "feat(JIRA-XX): descripción del cambio"
```

### 5. Publicar la rama

```bash
git push -u origin FEATURE-JIRA-XX-DESCRIPCION
```

### 6. Crear un Pull Request

Crear un Pull Request desde la rama de trabajo hacia `develop`, incluyendo:

- Descripción de los cambios.
- Actividad correspondiente.
- Evidencias de funcionamiento.
- Resultados de las pruebas.
- Observaciones relevantes.

## Normas de colaboración

1. Actualizar develop antes de iniciar una actividad.
2. Crear una rama independiente por tarea.
3. Respetar la arquitectura del proyecto.
4. Utilizar TypeScript para los nuevos componentes.
5. Mantener el código organizado y reutilizable.
6. Realizar commits descriptivos.
7. No subir archivos privados ni credenciales.
8. No modificar las ramas protegidas directamente.
9. Verificar las pruebas y la compilación.
10. Crear Pull Requests hacia develop.
11. Revisar los cambios antes de aprobar un Pull Request.
12. Coordinar los cambios de la API con el equipo de backend.

## Estado inicial del proyecto

- [x] Configuración de Node.js y npm.
- [x] Configuración de React, TypeScript y Vite.
- [x] Integración de Tailwind CSS.
- [x] Arquitectura modular de directorios.
- [x] Configuración de React Router.
- [x] Variables de entorno.
- [x] Comunicación con NestJS.
- [x] Pantalla inicial de desarrollo.
- [x] Manejo de errores de conexión.
- [x] Página 404.
- [x] Configuración de pruebas automatizadas.
- [x] Auditoría inicial de dependencias.
- [ ] Diseño definitivo de interfaces.
- [ ] Integración de mapas.
- [ ] Autenticación de usuarios.
- [ ] Búsqueda y filtrado de parqueaderos.
- [ ] Visualización de tarifas y horarios.
- [ ] Consulta de disponibilidad.
- [ ] Panel de propietarios.
- [ ] Integración de funcionalidades completas.
- [ ] Despliegue del sistema.

## Repositorios del proyecto

- Organización: https://github.com/parkito-ute
- Frontend: https://github.com/parkito-ute/parkito-frontend
- Backend: https://github.com/parkito-ute/parkito-backend

## Información académica

- **Universidad:** Universidad UTE
- **Carrera:** Tecnología Superior en Desarrollo de Software
- **Semestre:** Tercero
- **Proyecto integrador:** Parkito
- **Periodo:** 2026-2027

---

Desarrollado por el equipo de Parkito — Universidad UTE.
