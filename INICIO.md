# ftd_summarket — Guía de inicio

Frontend Summarket (template Inspinia + React + Vite).

## Requisito importante: versión de Node.js

Este proyecto usa **Vite 8**, que **no funciona con Node 14 ni Node 16**.

| Requisito | Versión |
|-----------|---------|
| Node.js mínima | **20.19.0** |
| Recomendada en este equipo | **20.19.4** |

### Cómo comprobar tu versión

```powershell
node -v
```

Si ves `v14.x` o `v16.x`, **no uses esa terminal** hasta cambiar de versión.

### Error típico con Node antiguo

```
SyntaxError: Unexpected token '??='
```

Significa que el `node` activo en la terminal es demasiado viejo. Vite 8 usa sintaxis moderna que Node 14 no entiende.

---

## Opción A — nvm-windows (recomendado)

Si tienes **nvm** instalado:

```powershell
cd E:\LEANSOFT\Summarket\ftd_summarket
nvm install 20.19.4
nvm use 20.19.4
node -v
```

Debe mostrar: `v20.19.4`

Luego:

```powershell
npm install
npm run dev
```

---

## Opción B — Node instalado sin nvm

En este equipo existe Node 20.19.4 en:

```
C:\Program Files\node-v20.19.4-win-x64
```

En **PowerShell**, antes de `npm run dev`:

```powershell
cd E:\LEANSOFT\Summarket\ftd_summarket
$env:Path = "C:\Program Files\node-v20.19.4-win-x64;" + $env:Path
node -v
npm run dev
```

---

## Opción C — Script incluido en el proyecto (Windows)

Desde la carpeta del proyecto:

```powershell
.\scripts\dev.ps1
```

Ese script fuerza Node 20.19.4 en la sesión y arranca Vite.

---

## Comandos habituales

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo (http://localhost:5173) |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Previsualizar el build |
| `npm run generate:pages` | Regenerar las 120 páginas desde `src/pages/content/` |

Antes de `dev` y `build`, se ejecuta automáticamente `generate:pages` y la verificación de Node.

---

## Primera vez en el proyecto

```powershell
cd E:\LEANSOFT\Summarket\ftd_summarket
nvm use 20.19.4
npm install
npm run dev
```

### URLs

| App | URL |
|-----|-----|
| **Summarket** (login, menú dinámico, Fase 0) | http://localhost:5173/summarket/login |
| **Inspinia demo** (template original) | http://localhost:5173/dashboards/dashboard_1 |

El proxy de Vite reenvía `/graphql` al backend en `http://localhost:8080`. Arranca primero PostgreSQL y `ws_summarket` (ver `ws_summarket/README.md`).

**Credenciales bootstrap:** `admin@summarket.local` / `ChangeMe123!`

---

## Estructura rápida

```
src/
├── summarket/    # App Summarket (auth JWT, menú API, páginas Fase 0)
├── components/   # Layout Inspinia reutilizado
├── config/       # Menú demo Inspinia
├── layouts/      # MainLayout, TopNavLayout, BlankLayout
├── pages/
│   ├── content/    # HTML de cada vista demo (origen)
│   └── generated/  # Componentes generados (no editar a mano)
└── routes/       # AppShell (demo) + SummarketRouter en App.jsx
```

---

## Solución de problemas

### `Unexpected token '??='` al ejecutar `npm run dev`

- **Causa:** Node 14 (u otra versión &lt; 20.19) en el PATH.
- **Solución:** `nvm use 20.19.4` o usar `.\scripts\dev.ps1`.

### `npm run dev` no muestra URL / el proceso termina al instante

- Comprueba `node -v` en la **misma** terminal.
- Cierra y abre una terminal nueva después de `nvm use`.

### Puerto 5173 ocupado

```powershell
npm run dev -- --port 5174
```

### Cambios en HTML de vistas Inspinia

Edita archivos en `src/pages/content/*.html` y ejecuta:

```powershell
npm run generate:pages
```

---

## Siguiente paso (Summarket)

La capa Summarket ya vive en `src/summarket/`:

- Login JWT en `/summarket/login`
- Menú dinámico desde GraphQL (`myMenus`)
- Páginas Fase 0: dashboard, companies, branches, modules, roles
- El demo Inspinia en `/*` no se elimina

Pendiente: formularios CRUD en UI, más módulos según `plan_implementacion_v3.md`.

Más detalle técnico en [README.md](./README.md).
