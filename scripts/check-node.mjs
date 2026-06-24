/**
 * Verifica que Node cumpla el mínimo requerido por Vite 8.
 * Evita el error críptico: SyntaxError: Unexpected token '??='
 */
const MIN_MAJOR = 20;
const MIN_MINOR = 19;
const MIN_PATCH = 0;

const [major, minor, patch] = process.versions.node.split('.').map(Number);

function versionOk() {
  if (major > MIN_MAJOR) return true;
  if (major < MIN_MAJOR) return false;
  if (minor > MIN_MINOR) return true;
  if (minor < MIN_MINOR) return false;
  return patch >= MIN_PATCH;
}

if (!versionOk()) {
  console.error('');
  console.error('  ERROR: Node.js demasiado antiguo para ftd_summarket');
  console.error('');
  console.error(`  Actual:   v${process.versions.node}`);
  console.error(`  Requiere: v${MIN_MAJOR}.${MIN_MINOR}.${MIN_PATCH} o superior`);
  console.error('');
  console.error('  El error "Unexpected token ??=" aparece cuando se usa Node 14/16.');
  console.error('');
  console.error('  Solución (nvm-windows):');
  console.error('    nvm install 20.19.4');
  console.error('    nvm use 20.19.4');
  console.error('    npm run dev');
  console.error('');
  console.error('  O en Windows sin nvm:');
  console.error('    .\\scripts\\dev.ps1');
  console.error('');
  console.error('  Ver INICIO.md para más detalle.');
  console.error('');
  process.exit(1);
}
