/**
 * Generates lazy-loaded page components from routeEntries.json + HTML content.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const ROUTES_FILE = path.join(ROOT, 'src', 'config', 'routeEntries.json');
const PAGES_DIR = path.join(ROOT, 'src', 'pages', 'generated');

const routeEntries = JSON.parse(fs.readFileSync(ROUTES_FILE, 'utf8'));

if (!fs.existsSync(PAGES_DIR)) {
  fs.mkdirSync(PAGES_DIR, { recursive: true });
}

const lazyImports = [];
const registryEntries = [];

for (const route of routeEntries) {
  const componentName = route.name;
  const filePath = path.join(PAGES_DIR, `${componentName}.jsx`);

  const code = `import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/${componentName}.html?raw';
import meta from '../content/${componentName}.meta.json';

export default function ${componentName}() {
  return <HtmlPage content={content} meta={meta} />;
}
`;

  fs.writeFileSync(filePath, code, 'utf8');

  lazyImports.push(
    `const ${componentName} = lazy(() => import('./${componentName}.jsx'));`,
  );
  registryEntries.push(
    `  { path: ${JSON.stringify(route.path)}, name: ${JSON.stringify(route.name)}, layout: ${JSON.stringify(route.layout)}, title: ${JSON.stringify(route.title)} },`,
  );
}

const indexCode = `import { lazy } from 'react';

${lazyImports.join('\n')}

export const pageComponents = {
${routeEntries.map((r) => `  ${r.name},`).join('\n')}
};

export const routeRegistry = [
${registryEntries.join('\n')}
];
`;

fs.writeFileSync(path.join(PAGES_DIR, 'index.js'), indexCode, 'utf8');
console.log(`Generated ${routeEntries.length} page components.`);
