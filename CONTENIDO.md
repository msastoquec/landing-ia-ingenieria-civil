# Contenido de la landing — qué falta y dónde cambiarlo

Todos los textos viven en `index.html`. Este archivo es tu lista de pendientes y tu mapa
para editar sin romper nada.

---

## 1. Lo que falta antes de publicar

Ya resuelto: WhatsApp, política de datos, testimonios (se quitó la sección), titular/bio,
cifras del hero, credenciales y foto — todo eso se completó con datos reales de tu hoja de
vida y tu foto de perfil.

Búscalos en el código con `Ctrl+F` → **`[POR CONFIRMAR]`** para ver lo que queda.

| # | Qué falta | Dónde | Bloquea publicar |
|---|---|---|---|
| 1 | **Precio de las 5 clases pagas** del curso de lanzamiento | `index.html`, sección `id="curso"` | Sí — no se puede vender sin precio |
| 2 | **Fecha de inicio** del curso | `index.html`, sección `id="curso"` | Sí, o quítalo y di "próximamente" |
| 3 | **Modalidad** del curso (virtual en vivo o presencial) | `index.html`, sección `id="curso"` | Sí |
| 4 | Fecha de la próxima cohorte (tarjeta de Modalidades) | `index.html`, `class="plan--destacado"` | No |
| 5 | Si entregas certificado o no | `index.html`, FAQ | No |
| 6 | Dominio final | `index.html`, `<link rel="canonical">` | No |
| 7 | **Confirmar correo de contacto** | ver nota abajo | No, pero revísalo |

### Sobre el curso de lanzamiento

La sección **"Curso"** (`id="curso"`, justo después del hero) es el producto que se lanza
primero: **Presupuestos de obra, APU y comparativos financieros con IA** — 8 sesiones de
2 horas (3 gratis + 5 con costo). El temario completo de las 8 clases ya está escrito.
Lo único que falta son los tres datos de la tabla de arriba: precio, fecha y modalidad.
Búscalos con `Ctrl+F` → `[POR CONFIRMAR` dentro de esa sección.

### Nota sobre el correo de contacto

El sitio usa `msastoquec@gmail.com` (footer, schema, mailto). Tu hoja de vida trae
`msastoque@hotmail.com`. Si prefieres que el público te escriba al Hotmail, dímelo y
cambio las tres referencias.

---

## 2. Tres advertencias que te importan más que el diseño

### 2.1 Los testimonios están vacíos a propósito

La sección "Resultados" tiene tres tarjetas en blanco. **No las rellenes con textos
inventados.** Le estás vendiendo a constructoras, interventorías y entidades públicas: es
un sector chico donde todos se conocen y basta una llamada para verificar. Además,
publicar testimonios falsos es publicidad engañosa bajo el Estatuto del Consumidor
(Ley 1480 de 2011).

Dos caminos honestos:
- Consigue 2 o 3 testimonios reales con nombre, cargo y empresa, **con autorización escrita**
  para publicarlos.
- Si aún no los tienes, **borra la sección completa** (todo el bloque `<section id="resultados">`).
  Una landing sin testimonios se ve nueva. Con testimonios falsos se ve mentirosa.

### 2.2 Las cifras del hero deben ser verificables

`[XX] años` y `[XX] procesos` tienen que ser números que puedas sustentar si un cliente
pregunta. Si solo tienes uno con certeza, deja ese y borra las otras tarjetas.

### 2.3 El panel de "antes y después" dice tiempos ilustrativos

Los tiempos del hero (4 h → 40 min, etc.) son ejemplos del *tipo* de tarea, y así lo dice el
pie de la tarjeta. **No los presentes como resultados medidos** hasta que los hayas medido
con un cliente real. Si un día los mides, cambia el texto del pie por la fuente del dato.

---

## 3. Mapa de secciones

| Sección | `id` en el HTML | Qué hace |
|---|---|---|
| Cabecera | `cabecera` | Menú fijo arriba, se vuelve hamburguesa en celular |
| Hero | — | Titular, dos botones, cifras, panel antes/después |
| El problema | `dolor` | 6 tarjetas con los dolores del oficio |
| Los programas | `programas` | Ruta A (obra) y Ruta B (licitaciones) |
| Qué logras | `logros` | 6 entregables concretos del taller |
| Modalidades | `modalidades` | In-company · Cohorte · 1 a 1. Sin precios |
| Cómo funciona | `proceso` | Los 4 pasos |
| Quién soy | `quien-soy` | Tu foto, bio y credenciales |
| Resultados | `resultados` | Testimonios (vacíos, ver 2.1) |
| Preguntas | `faq` | 7 preguntas frecuentes |
| Inscripción | `inscripcion` | El formulario con Ley 1581 |
| Pie | `contacto` | Contacto y política de datos |

---

## 4. Cómo cambiar las cosas más comunes

### Poner tu número de WhatsApp
Abre `js/main.js` y cambia la línea 20 aproximadamente:
```js
var WHATSAPP = '573001234567';  // tu número, con 57 adelante y sin espacios ni +
```
Esto activa a la vez el botón flotante verde y el envío del formulario.

### Cambiar dónde llegan los leads
En `js/main.js`, arriba del todo:
```js
var MODO_ENVIO = 'whatsapp';   // o 'formspree'
```
- **`whatsapp`** (actual): al enviar, se abre WhatsApp con todos los datos ya escritos.
  Cero configuración. No te queda base de datos.
- **`formspree`**: los datos llegan a tu correo. Crea el formulario gratis en formspree.io,
  apúntalo a `msastoquec@gmail.com` y pega la URL en la variable `FORMSPREE`. El plan
  gratuito cubre unos 50 envíos al mes.

### Cambiar los colores
Todo está en `css/styles.css`, primeras 20 líneas, bloque `:root`. Cambia `--ambar` y
`--azul-700` y el sitio entero se actualiza.

> ⚠️ El ámbar y el amarillo solo se usan con texto oscuro encima. Si pones texto blanco
> sobre amarillo, deja de cumplir contraste accesible y se vuelve ilegible en celular
> bajo el sol — que es exactamente donde está tu público.

### Agregar o quitar un campo del formulario
1. Copia un bloque `<div class="campo">…</div>` en `index.html`.
2. Ponle un `id` y un `name` nuevos.
3. En `js/main.js`, función `recoger()`, agrega la línea correspondiente para que ese dato
   viaje en el mensaje.

### Borrar una sección completa
Busca `<section` con el `id` de la tabla de arriba y borra hasta su `</section>`. Después
borra también su enlace en el menú (`<nav>`), si lo tenía.

---

## 5. Textos que quizá quieras ajustar al leerlos en voz alta

El titular actual es deliberadamente directo:

> "Deja de perder los fines de semana armando informes de obra y pliegos de licitación."

Habla del dolor, no de la tecnología, que es lo que funciona con este público. Si te suena
muy fuerte para tu estilo, alternativas del mismo tipo:

- "El informe de obra que te toma cuatro horas puede tomarte cuarenta minutos."
- "IA para ingenieros civiles que no tienen tiempo de aprender IA."
- "Tu equipo no necesita saber de inteligencia artificial. Necesita entregar más rápido."

Lo que **no** recomiendo es un titular tipo "Transforma tu empresa con el poder de la IA":
no dice nada, y este público lo lee como humo.
