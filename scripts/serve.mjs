import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicFiles = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/src/app.js', ['src/app.js', 'text/javascript; charset=utf-8']],
  ['/src/content.js', ['src/content.js', 'text/javascript; charset=utf-8']],
  ['/src/styles.css', ['src/styles.css', 'text/css; charset=utf-8']],
  ['/src/prototype.js', ['src/prototype.js', 'text/javascript; charset=utf-8']],
  ['/src/prototype.css', ['src/prototype.css', 'text/css; charset=utf-8']],
  ['/src/prototype-care.png', ['src/prototype-care.png', 'image/png']],
  ['/src/prototype-actions.png', ['src/prototype-actions.png', 'image/png']],
]);

export function createPreviewServer() {
  return createServer(async (req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const asset = publicFiles.get(pathname);
    if (!['GET', 'HEAD'].includes(req.method) || !asset) {
      res.writeHead(404).end('Não encontrado');
      return;
    }
    try {
      let data = await readFile(resolve(root, asset[0]));
      // Disposable design study; only the local preview server exposes these variants.
      if (asset[0] === 'index.html' && ['A', 'B', 'C'].includes(new URL(req.url, 'http://localhost').searchParams.get('variant'))) {
        data = Buffer.from(data.toString('utf8').replace('/src/app.js', '/src/prototype.js').replace('/src/styles.css', '/src/prototype.css'));
      }
      res.writeHead(200, { 'Content-Type': asset[1], 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      res.writeHead(404).end('Arquivo da prévia ainda não disponível');
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4173);
  createPreviewServer().listen(port, '127.0.0.1', () => console.log(`Prévia local: http://127.0.0.1:${port}`));
}
