# Imágenes de la landing

Los gráficos actuales son SVG generados, para que el sitio cargue sin depender de nada
externo. Cuando tengas los archivos reales, reemplázalos aquí con **el mismo nombre** y no
hay que tocar el HTML.

| Archivo | Qué es | Tamaño recomendado |
|---|---|---|
| `favicon.svg` | Ícono de la pestaña del navegador. Hoy es un monograma "MS" provisional. | Cuadrado, SVG o PNG 512×512 |
| `og-image.svg` | Imagen que se ve al compartir el link en WhatsApp, LinkedIn o Facebook. | **1200×630 px** exactos |
| `manuel.jpg` | Foto de perfil en la sección "Quién soy". Comprimida a 680×774 px / ~49 KB. | Cuadrada o vertical, cara centrada |

## Sobre la foto

Ya está puesta. Si quieres cambiarla, guarda el nuevo archivo con el mismo nombre
`manuel.jpg` en esta carpeta — el HTML no necesita ningún cambio.

Si el archivo pesa mucho (más de ~200 KB) o mide más de 800 px de ancho, conviene
reducirlo antes de reemplazarlo para que la página cargue rápido en celular.

## Sobre la imagen para compartir (`og-image`)

Si prefieres un PNG en vez del SVG, guárdalo como `og-image.png` y cambia las dos
referencias en el `<head>` de `index.html` (`og:image` y `twitter:image`). Algunas apps de
mensajería no renderizan SVG en las previsualizaciones, así que un PNG es la opción segura
cuando el sitio ya esté publicado.
