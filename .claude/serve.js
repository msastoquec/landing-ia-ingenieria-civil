// Servidor estático mínimo para ver la landing en local.
// Sin dependencias: solo Node. Uso: node .claude/serve.js
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5173;
const ROOT = path.resolve(__dirname, '..');

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
};

http
  .createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const rel = url === '/' ? 'index.html' : url.replace(/^\/+/, '');
    const archivo = path.resolve(ROOT, rel);

    // No servir nada fuera de la carpeta del proyecto.
    if (!archivo.startsWith(ROOT)) {
      res.writeHead(403).end('403');
      return;
    }

    fs.readFile(archivo, (err, datos) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404</h1><p>No se encontro: ' + rel + '</p>');
        return;
      }
      res.writeHead(200, {
        'Content-Type': TIPOS[path.extname(archivo).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(datos);
    });
  })
  .listen(PORT, () => {
    console.log('Landing en http://localhost:' + PORT);
  });
