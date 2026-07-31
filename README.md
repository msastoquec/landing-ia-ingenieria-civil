# Landing — Capacitación en IA para ingeniería civil

Página de una sola pantalla para vender capacitaciones en uso de IA aplicada a
**administración de obras civiles** y **presentación de licitaciones**.

HTML, CSS y JavaScript puros. Sin frameworks, sin `npm install`, sin proceso de compilación.
Se abre y funciona.

---

## Ver la página en tu computador

```bash
node .claude/serve.js
```

Luego abre <http://localhost:5173>. Para detenerlo, `Ctrl+C`.

También puedes abrir `index.html` con doble clic: funciona todo igual, solo cambia que la
barra de direcciones muestra una ruta de archivo en vez de `localhost`.

---

## Publicarla en internet

### Opción rápida — Netlify Drop (gratis, sin cuenta al inicio)
1. Entra a <https://app.netlify.com/drop>.
2. Arrastra la carpeta `BOOTCAMP` completa a la ventana.
3. Listo. Te dan una URL tipo `algo-random.netlify.app` en segundos.
4. Si después creas cuenta, puedes conectarle tu propio dominio.

### Opción con dominio propio
Cualquier hosting estático sirve: Netlify, Vercel, Cloudflare Pages o GitHub Pages. Sube
los archivos tal cual, sin configuración especial. Después de conectar el dominio, actualiza
la etiqueta `<link rel="canonical">` en `index.html`.

---

## Antes de publicar

Lee **[CONTENIDO.md](CONTENIDO.md)**. Tiene la lista de lo que falta y tres advertencias
que importan. En resumen, hay tres cosas que **bloquean** la publicación:

1. **Falta tu número de WhatsApp** (`js/main.js`, variable `WHATSAPP`). Sin él, el formulario
   muestra un error en vez de enviar.
2. **Falta la política de tratamiento de datos** (pie de página). El formulario pide aceptar
   un documento que hoy no existe — eso es un problema legal, no cosmético.
3. **Los testimonios están vacíos.** O consigues reales, o borras la sección. No los inventes.

---

## Estructura

```
index.html          toda la página
css/styles.css      estilos y paleta (bloque :root arriba del todo)
js/main.js          menú, validación y envío del formulario
assets/             íconos e imágenes — ver assets/README.md
CONTENIDO.md        qué falta y cómo editar cada cosa
.claude/serve.js    servidor local, solo para desarrollo
```

---

## Decisiones técnicas

- **Sin dependencias.** Un sitio de una página no justifica un build. Editas un archivo,
  refrescas, ves el cambio. En dos años seguirá abriendo sin actualizar nada.
- **Formulario a WhatsApp por defecto.** Es el canal donde este público realmente responde,
  y no necesita servidor ni cuenta. Está listo para conmutar a Formspree cambiando una
  variable, si prefieres que te quede base de datos.
- **Doble consentimiento (Ley 1581 de 2012).** El botón de envío está deshabilitado hasta que
  se marquen las dos casillas. No es un adorno: es el requisito para poder contactar
  legalmente a quien deja sus datos.
- **Accesibilidad.** Navegable completa con teclado, foco siempre visible, contraste AA, y
  el amarillo nunca lleva texto blanco encima. Importa porque buena parte de tu tráfico va a
  entrar desde el celular, con brillo de sol y una mano ocupada.
- **Sin banner de cookies** porque no hay analítica instalada. Si algún día agregas Google
  Analytics, vas a necesitar uno. Plausible o Umami te lo evitan.
