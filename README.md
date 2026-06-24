# ftd_summarket

Frontend Summarket basado en el template **Inspinia** (HTML5 Full Version), migrado a **React + Vite** con estructura moderna y clara.

## Stack

- React 19
- Vite 8
- React Router 7
- Inspinia 2.9 (Bootstrap 3, Font Awesome, jQuery plugins)

## Requisitos

- Node.js **≥ 20.19.0** (Vite 8 no funciona con Node 14/16)

**Guía paso a paso (español):** [INICIO.md](./INICIO.md)

```powershell
nvm use 20.19.4
node -v   # debe ser v20.19.x
```

## Inicio rápido

```powershell
cd ftd_summarket
npm install
npm run dev
```

En Windows, si `node -v` sigue en v14: `.\scripts\dev.ps1`

Abre http://localhost:5173 — redirige al dashboard principal.

## Estructura del proyecto

```
ftd_summarket/
├── public/                 # Assets Inspinia (css, js, img, fonts, plugins)
├── scripts/
│   └── generate-pages.mjs  # Genera componentes desde HTML content
├── src/
│   ├── components/
│   │   ├── common/         # HtmlPage (render de vistas HTML)
│   │   └── layout/         # Navigation, TopHeader, Footer, etc.
│   ├── config/             # Menú, rutas, opciones de layout
│   ├── hooks/              # useMetisMenu, useLayoutHelpers, useBodyClass
│   ├── layouts/            # MainLayout, TopNavLayout, BlankLayout
│   ├── pages/
│   │   ├── content/        # HTML + meta JSON (120 vistas Inspinia)
│   │   └── generated/      # Componentes React generados (auto)
│   ├── routes/             # AppShell, PageLoader
│   ├── styles/             # Ajustes CSS propios
│   └── utils/              # Helpers jQuery / plugins de página
├── index.html              # CSS y JS globales Inspinia
└── vite.config.js
```

## Cómo funciona

1. Cada vista Inspinia está en `src/pages/content/*.html` con su `*.meta.json` (scripts, estilos, bodyClass).
2. `npm run generate:pages` crea componentes en `src/pages/generated/` que usan `HtmlPage`.
3. `AppShell` resuelve la ruta actual contra `routeEntries.json` y monta el layout + página correctos.
4. Las páginas con gráficos/plugins cargan sus assets dinámicamente (como el template original).

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Desarrollo (regenera páginas antes de arrancar) |
| `npm run build` | Build de producción |
| `npm run generate:pages` | Regenerar componentes desde content |
| `npm run preview` | Previsualizar build |

## Personalización Summarket

Este proyecto es el **punto de partida** del frontend. Para integrar con el backend (`ws_summarket`):

- Reemplazar páginas demo por módulos reales (inventario, ventas, tesorería).
- Añadir `src/services/` para llamadas GraphQL.
- Añadir `src/context/` o Zustand para auth y permisos.
- Simplificar el menú en `src/config/navigationMenu.js`.

## Origen

Migrado desde `inspinia-reactjs-full` (Webpack + React 0.14) a Vite + React moderno manteniendo el contenido visual y las 120 vistas del template.
