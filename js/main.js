/* =========================================================
   Landing — IA para ingeniería civil
   JavaScript sin librerías.
   ========================================================= */
(function () {
  'use strict';

  /* =======================================================
     CONFIGURACIÓN — lo único que necesitas tocar
     ======================================================= */

  // 'whatsapp'  → el formulario abre WhatsApp con el mensaje ya escrito.
  // 'formspree' → el formulario envía los datos a tu correo (requiere cuenta).
  var MODO_ENVIO = 'whatsapp';

  // Tu número con indicativo de país, solo dígitos. Colombia = 57.
  // Ejemplo: 3001234567 en Colombia se escribe '573001234567'.
  var WHATSAPP = '573178932817';

  // Solo si usas MODO_ENVIO = 'formspree'. Crea el formulario gratis en
  // formspree.io, apúntalo a msastoquec@gmail.com y pega aquí la URL que te dan.
  var FORMSPREE = 'https://formspree.io/f/XXXXXXXX';

  /* ======================================================= */

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- 1. Año del pie ---------- */
  var anio = $('#anio');
  if (anio) anio.textContent = String(new Date().getFullYear());

  /* ---------- 1.b Abrir la política de datos si llegan a su enlace ----------
     El navegador ya abre un <details> nativamente al enlazar a su id, pero no
     todos los navegadores en uso lo hacen todavía. Este respaldo lo garantiza. */
  function abrirPoliticaSiCorresponde() {
    if (location.hash !== '#politica-datos') return;
    var detalle = $('#politica-datos');
    if (detalle && !detalle.open) {
      detalle.open = true;
      detalle.scrollIntoView({ block: 'start' });
    }
  }
  window.addEventListener('hashchange', abrirPoliticaSiCorresponde);
  abrirPoliticaSiCorresponde();

  /* ---------- 2. Menú móvil ---------- */
  var btnMenu = $('#btnMenu');
  var nav = $('#navPrincipal');

  function cerrarMenu() {
    if (!nav || !btnMenu) return;
    nav.classList.remove('esta-abierta');
    btnMenu.setAttribute('aria-expanded', 'false');
    btnMenu.setAttribute('aria-label', 'Abrir menú');
  }

  if (btnMenu && nav) {
    btnMenu.addEventListener('click', function () {
      var abierto = nav.classList.toggle('esta-abierta');
      btnMenu.setAttribute('aria-expanded', String(abierto));
      btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    $$('a', nav).forEach(function (a) {
      a.addEventListener('click', cerrarMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('esta-abierta')) {
        cerrarMenu();
        btnMenu.focus();
      }
    });

    // Al pasar a escritorio el menú desplegable ya no aplica.
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) cerrarMenu();
    });
  }

  /* ---------- 3 y 4. Reacciones al scroll ----------
     Se calcula con getBoundingClientRect en vez de IntersectionObserver: es igual de
     barato con rAF y funciona en cualquier navegador y en cualquier contexto de
     renderizado. Un solo listener resuelve las dos cosas. */
  var enlacesNav = $$('.nav__lista a[href^="#"]');
  var secciones = enlacesNav
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  var wa = $('#waFlotante');
  var zonaFinal = $('#inscripcion');

  function alHacerScroll() {
    var alto = window.innerHeight || document.documentElement.clientHeight;

    // Enlace activo: la sección que cruza el tercio superior de la pantalla.
    if (secciones.length) {
      var activa = null;
      secciones.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.top <= alto * 0.35 && r.bottom > alto * 0.35) activa = s.id;
      });
      enlacesNav.forEach(function (a) {
        a.classList.toggle('esta-activo', activa !== null && a.getAttribute('href') === '#' + activa);
      });
    }

    // El botón flotante se esconde sobre el formulario para no tapar el "Enviar".
    if (wa && zonaFinal) {
      var f = zonaFinal.getBoundingClientRect();
      wa.classList.toggle('esta-oculto', f.top < alto * 0.9 && f.bottom > 0);
    }
  }

  // Throttle simple: responde de inmediato y luego como mucho cada 80 ms,
  // con una última pasada al detenerse el scroll.
  var ultima = 0;
  var temporizador = null;

  function pedirActualizacion() {
    var ahora = Date.now();
    clearTimeout(temporizador);

    if (ahora - ultima >= 80) {
      ultima = ahora;
      alHacerScroll();
    }
    temporizador = setTimeout(function () {
      ultima = Date.now();
      alHacerScroll();
    }, 90);
  }

  window.addEventListener('scroll', pedirActualizacion, { passive: true });
  window.addEventListener('resize', pedirActualizacion);
  alHacerScroll();

  // Si el número ya está configurado, el botón abre WhatsApp directo.
  // Mientras tenga las X, apunta al formulario para no dejar un link roto.
  if (wa && WHATSAPP.indexOf('X') === -1) {
    wa.href = 'https://wa.me/' + WHATSAPP + '?text=' +
      encodeURIComponent('Hola Manuel, vi tu página de capacitación en IA para ingeniería civil y quiero más información.');
    wa.target = '_blank';
    wa.rel = 'noopener';
  }

  /* ---------- 5. Formulario ---------- */
  var form = $('#formLead');
  if (!form) return;

  var btnEnviar = $('#btnEnviar');
  var ayuda = $('#ayudaEnvio');
  var estado = $('#estadoEnvio');
  var habeas = $('#habeas');
  var politica = $('#politica');

  // 5.1 El envío solo se habilita con las dos autorizaciones marcadas.
  function revisarConsentimientos() {
    var ok = habeas.checked && politica.checked;
    btnEnviar.disabled = !ok;
    ayuda.textContent = ok
      ? 'Te escribo dentro de las próximas 24 horas hábiles.'
      : 'Marca las dos autorizaciones para habilitar el envío.';
  }
  habeas.addEventListener('change', revisarConsentimientos);
  politica.addEventListener('change', revisarConsentimientos);
  revisarConsentimientos();

  // 5.2 Validación en español
  function mostrarError(nombre, texto) {
    var p = $('[data-error-de="' + nombre + '"]');
    if (!p) return;
    p.textContent = texto;
    p.hidden = !texto;
  }

  function limpiarErrores() {
    $$('.campo__error').forEach(function (p) { p.hidden = true; p.textContent = ''; });
    $$('[aria-invalid]', form).forEach(function (c) { c.removeAttribute('aria-invalid'); });
  }

  function validar() {
    limpiarErrores();
    var errores = [];

    var nombre = $('#nombre');
    if (nombre.value.trim().length < 3) {
      mostrarError('nombre', 'Escribe tu nombre completo.');
      nombre.setAttribute('aria-invalid', 'true');
      errores.push(nombre);
    }

    var correo = $('#correo');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.value.trim())) {
      mostrarError('correo', 'Revisa el correo, parece incompleto.');
      correo.setAttribute('aria-invalid', 'true');
      errores.push(correo);
    }

    var telefono = $('#telefono');
    if (telefono.value.replace(/\D/g, '').length < 7) {
      mostrarError('telefono', 'Escribe un número de WhatsApp válido.');
      telefono.setAttribute('aria-invalid', 'true');
      errores.push(telefono);
    }

    var rol = $('#rol');
    if (!rol.value) {
      mostrarError('rol', 'Selecciona tu rol.');
      rol.setAttribute('aria-invalid', 'true');
      errores.push(rol);
    }

    if (!marcados('interes').length) {
      mostrarError('interes', 'Elige al menos un tema de interés.');
      errores.push($('input[name="interes"]'));
    }

    if (!habeas.checked || !politica.checked) {
      mostrarError('consentimiento', 'Debes autorizar el tratamiento de tus datos.');
      errores.push(habeas);
    }

    if (errores.length) {
      errores[0].focus();
      return false;
    }
    return true;
  }

  function marcados(nombre) {
    return $$('input[name="' + nombre + '"]:checked', form).map(function (c) { return c.value; });
  }

  // 5.3 Recoger los datos
  function recoger() {
    return {
      Nombre: $('#nombre').value.trim(),
      Correo: $('#correo').value.trim(),
      WhatsApp: $('#telefono').value.trim(),
      Empresa: $('#empresa').value.trim() || '(no indicó)',
      Ciudad: $('#ciudad').value.trim() || '(no indicó)',
      Rol: $('#rol').value,
      'Personas a capacitar': $('#equipo').value || '(no indicó)',
      Interés: marcados('interes').join(', '),
      Modalidad: marcados('modalidad').join(', ') || '(no indicó)',
      Mensaje: $('#mensaje').value.trim() || '(sin mensaje)',
      'Autoriza Ley 1581': 'Sí',
    };
  }

  function armarTexto(datos) {
    var lineas = ['Hola Manuel, quiero agendar el diagnóstico gratuito.', ''];
    Object.keys(datos).forEach(function (k) {
      lineas.push(k + ': ' + datos[k]);
    });
    return lineas.join('\n');
  }

  // 5.4 Envío
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    estado.textContent = '';
    estado.className = 'formulario__estado';

    if (!validar()) return;

    var datos = recoger();

    if (MODO_ENVIO === 'formspree') {
      if (FORMSPREE.indexOf('X') !== -1) {
        estado.textContent = 'Falta configurar la URL de Formspree en js/main.js.';
        estado.className = 'formulario__estado es-error';
        return;
      }
      btnEnviar.disabled = true;
      estado.textContent = 'Enviando…';

      fetch(FORMSPREE, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      })
        .then(function (r) {
          if (!r.ok) throw new Error('respuesta ' + r.status);
          form.reset();
          revisarConsentimientos();
          estado.textContent = '¡Listo! Recibí tus datos y te escribo pronto.';
          estado.className = 'formulario__estado es-ok';
        })
        .catch(function () {
          btnEnviar.disabled = false;
          estado.textContent = 'No se pudo enviar. Escríbeme directo a msastoquec@gmail.com.';
          estado.className = 'formulario__estado es-error';
        });
      return;
    }

    // Modo WhatsApp
    if (WHATSAPP.indexOf('X') !== -1) {
      estado.textContent = 'Falta configurar el número de WhatsApp en js/main.js (variable WHATSAPP).';
      estado.className = 'formulario__estado es-error';
      return;
    }

    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(armarTexto(datos));
    window.open(url, '_blank', 'noopener');
    estado.textContent = 'Te abrí WhatsApp con el mensaje listo. Solo dale enviar.';
    estado.className = 'formulario__estado es-ok';
  });

  // 5.5 Al corregir un campo, se borra su error
  $$('input, select, textarea', form).forEach(function (campo) {
    campo.addEventListener('input', function () {
      if (campo.getAttribute('aria-invalid')) {
        campo.removeAttribute('aria-invalid');
        mostrarError(campo.id, '');
      }
    });
  });
})();
