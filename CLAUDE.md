# CIVILIA — landing-ia

Handoff para continuar este proyecto en una nueva sesión de Claude Code. Léelo antes de
hacer cambios.

## Qué es esto

Landing page de venta de capacitaciones en IA para ingeniería civil (administración de
obras civiles y licitaciones), del negocio **CIVILIA** de Manuel Sastoque, ingeniero civil
con +30 años de experiencia (BIOPROTEG S.A.S., Contraloría de Bogotá, consorcios viales).

- **Repo:** [github.com/msastoquec/landing-ia-ingenieria-civil](https://github.com/msastoquec/landing-ia-ingenieria-civil) (público)
- **Sitio en vivo:** <https://landing-ia-ingenieria-civil.vercel.app>
- **Despliegue:** automático — cada `git push` a `main` republica solo en Vercel (ya conectado por el usuario desde su dashboard).
- **gh CLI:** ya autenticado en esta máquina como `msastoquec` (no hace falta volver a loguear).

## Stack

HTML + CSS + JS puros, **sin build, sin dependencias, sin framework**. Editar un archivo y
refrescar es todo el ciclo.

```
index.html          toda la página, una sola pantalla larga
css/styles.css       design tokens (bloque :root) + estilos, mobile-first
js/main.js           menú, scroll-spy, validación y envío del formulario
assets/               imágenes, logo, favicon — ver assets/README.md
CONTENIDO.md          qué falta y cómo editar cada cosa (léelo, está muy al día)
README.md             cómo correr en local y cómo publicar
.claude/serve.js      servidor estático de desarrollo, sin dependencias
.claude/skills/impeccable/  guías de diseño instaladas (solo Markdown, sin hooks ni servidor live)
```

Correr en local:
```bash
node .claude/serve.js
```
luego abrir `http://localhost:5173`.

## Sistema de diseño (ya establecido, no lo reinventes)

- **Paleta:** navy `#0B1F33`/`#14456E` (primario) + ámbar `#F5B301` (acento/CTA) + un
  turquesa `#0D7D6C` agregado para el eslogan del hero (tomado del logotipo). El ámbar
  **nunca** lleva texto blanco encima (falla contraste).
- **Tipografía:** Sora (títulos) + Inter (cuerpo), vía Google Fonts.
- **Componentes reusables ya nombrados de forma neutral** (no "hero__algo" aunque se usen
  fuera del hero): `.cifras-destacadas`, `.fila-cta`, `.precio`, `.marcador` (para contenido
  pendiente), `.lista-check`, `.ruta` (tarjetas con borde superior de color).
- **Accesibilidad ya auditada** con la skill Impeccable instalada en
  `.claude/skills/impeccable/`: contraste AA verificado en todo, tabla comparativa real
  (no divs decorativos ocultos), `aria-describedby` en el botón de envío, medida de lectura
  ≤75ch en párrafos largos. Si agregas contenido nuevo, mantené ese estándar.

## Regla de contenido que no se negocia

**Nunca inventar credenciales, testimonios o cifras.** Ya se descartó una sección de
testimonios completa por esto (ver historial de commits). Todo dato de credibilidad debe
venir de la hoja de vida real de Manuel o de algo que él confirme explícitamente. Si falta
un dato, se marca `[POR CONFIRMAR]` con la clase `.marcador` — nunca se rellena a ciegas.

## Pendiente ahora mismo

Tres datos bloquean poder vender el curso de lanzamiento (sección `id="curso"` en
`index.html`, buscar `[POR CONFIRMAR]`):
1. Precio de las 5 clases pagas del curso "Presupuestos, APU y comparativos financieros".
2. Fecha de inicio del curso.
3. Modalidad (virtual en vivo o presencial).

## En curso / próximo paso conversado

El usuario dijo que **sí tiene fotos reales** de obra/equipo/proyectos y las va a compartir
para agregarlas a la página (inspirado en revisar, solo como referencia de técnica visual —
sin copiar su paleta ni tipografía — el sitio `aurora-bakery.vercel.app`: usa fotografía real
como ancla visual con `object-fit: cover` en vez de solo íconos/tablas). Cuando lleguen esas
fotos: comprimirlas (ver cómo se hizo con `assets/manuel.jpg`, de 837KB a 49KB con
PowerShell + System.Drawing, ya que este entorno no tiene Python real ni ImageMagick) y
ubicarlas en el hero y/o en "Dos rutas", manteniendo la paleta navy+ámbar actual.

## Nota sobre el entorno de esta máquina

- No hay Python real instalado (el `python` del PATH es el stub de Microsoft Store). Para
  imágenes se usa PowerShell + `System.Drawing` (resize/crop/compresión JPG).
- `pdftotext` (de Git for Windows) sirve para extraer texto de PDFs cuando `pdftoppm` no
  está disponible para el Read tool.
- El panel de navegador embebido de esta herramienta **no compone frames de fondo**:
  `IntersectionObserver`, `requestAnimationFrame` y las capturas de pantalla fallan o no
  disparan salvo que la pestaña esté activa/visible. El JS del sitio ya evita depender de
  eso (usa scroll + `setTimeout` en vez de `IntersectionObserver`/rAF puros).

## Housekeeping pendiente (bajo impacto)

Este proyecto vivía antes en `C:\Users\msast\OneDrive\Documentos\BOOTCAMP` y se movió acá.
Esa carpeta vieja quedó **vacía** (todo se movió sin pérdidas, verificado archivo por
archivo) pero no se pudo borrar desde la sesión anterior porque quedó fijada como directorio
de trabajo de esa sesión. Si sigue existiendo, el usuario la puede borrar a mano desde el
Explorador de Windows — está vacía, cero riesgo.
