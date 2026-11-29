// Fallback build that uses esbuild directly (no Vite needed).
// Normal workflow is `npm run build`; this exists for environments without Vite.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// createRequire lets NODE_PATH / ESBUILD_PATH locate esbuild even when it is not
// installed inside this project (ES module imports ignore NODE_PATH).
const require = createRequire(import.meta.url);
const { build } = require(process.env.ESBUILD_PATH || 'esbuild');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(resolve(dist, 'assets'), { recursive: true });

await build({
  entryPoints: [resolve(root, 'src/main.tsx')],
  outdir: resolve(dist, 'assets'),
  entryNames: 'main',
  bundle: true,
  minify: true,
  sourcemap: false,
  format: 'esm',
  target: 'es2020',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  nodePaths: (process.env.NODE_PATH ?? '').split(':').filter(Boolean),
  logLevel: 'info',
});

cpSync(resolve(root, 'public'), dist, { recursive: true });

for (const page of ['index.html', 'journal.html', 'certificates.html']) {
  const html = readFileSync(resolve(root, page), 'utf8')
    .replace(
      '<script type="module" src="/src/main.tsx"></script>',
      '<script type="module" src="/assets/main.js"></script>',
    )
    .replace('</head>', '    <link rel="stylesheet" href="/assets/main.css" />\n  </head>');
  writeFileSync(resolve(dist, page), html);
}
console.log('Static build written to dist/');
