// Impacchetta la build dell'app (dist-cf) in un solo JSON che il Worker include nel suo bundle.
// Perché non i "static assets" di Cloudflare: il caricamento degli asset usa un token temporaneo che il
// proxy delle sessioni Claude sostituisce (401). Così il deploy resta un solo `wrangler deploy` da main.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const root = join(import.meta.dirname, '..', 'dist-cf');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};
const TEXT = new Set(['.html', '.js', '.css', '.webmanifest', '.json', '.svg', '.txt']);

const files = {};
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name !== 'app-files.json' && TYPES[extname(name)]) {
      const ext = extname(name);
      const buf = readFileSync(p);
      files[`/${relative(root, p).split('\\').join('/')}`] = TEXT.has(ext) ? { type: TYPES[ext], text: buf.toString('utf8') } : { type: TYPES[ext], b64: buf.toString('base64') };
    }
  }
};
walk(root);
if (!files['/index.html']) throw new Error('dist-cf/index.html mancante: lancia prima la build');
writeFileSync(join(root, 'app-files.json'), JSON.stringify(files));
console.log(`app-files.json: ${Object.keys(files).length} file`);
