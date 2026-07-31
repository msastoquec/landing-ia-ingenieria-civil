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

El código ya vive en GitHub: **[github.com/msastoquec/landing-ia-ingenieria-civil](https://github.com/msastoquec/landing-ia-ingenieria-civil)**.

### Conectar con Vercel (recomendado, ya que tienes cuenta)
1. Entra a <https://vercel.com/new>.
2. Elige "Import Git Repository" y selecciona `landing-ia-ingenieria-civil`.
3. Vercel detecta que es un sitio estático — no cambies ningún ajuste, dale "Deploy".
4. En un minuto te da una URL tipo `landing-ia-ingenieria-civil.vercel.app`.
5. Desde ese momento, **cada vez que se haga `git push` a `main`, Vercel republica sola**.
   No hay que volver a subir archivos a mano.
6. Si quieres tu propio dominio, en el proyecto de Vercel ve a Settings → Domains.

### Alternativa rápida sin cuenta — Netlify Drop
1. Entra a <https://app.netlify.com/drop>.
2. Arrastra la carpeta del proyecto a la ventana.
3. Te da una URL al instante, pero sin republicación automática al hacer cambios.

Después de tener un dominio final, actualiza `<link rel="canonical">` en `index.html`.

---

## Antes de publicar

Lee **[CONTENIDO.md](CONTENIDO.md)** para el detalle. Los bloqueos originales (WhatsApp,
política de datos, testimonios) ya están resueltos. Lo único que falta para poder **vender**
el curso de lanzamiento son tres datos dentro de la sección `id="curso"` de `index.html`:
precio de las 5 clases pagas, fecha de inicio, y modalidad (virtual o presencial).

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
