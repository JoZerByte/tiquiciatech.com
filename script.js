// Tiquicia Tech — formulario de contacto
// Envía el mensaje a info@tiquiciatech.com por medio de FormSubmit (https://formsubmit.co).
// Si JavaScript falla o está desactivado, el formulario se envía de la forma tradicional.

(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Video: la miniatura se cambia por el reproductor de YouTube solo cuando la persona hace clic.
  // Sin JavaScript, el enlace abre el video en YouTube.
  document.querySelectorAll('a.video[data-video]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?autoplay=1&rel=0';
      frame.title = link.dataset.title;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      var box = document.createElement('div');
      box.className = 'video';
      box.appendChild(frame);
      link.replaceWith(box);
      frame.focus();
    });
  });

  var form = document.getElementById('contact-form');
  if (!form || !window.fetch) return;

  var status = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');
  var ENDPOINT = 'https://formsubmit.co/ajax/info@tiquiciatech.com';

  // Textos del formulario según el idioma de la página (<html lang>).
  var TEXTS = {
    es: {
      required: { nombre: 'Escriba su nombre.', correo: 'Escriba su correo electrónico.', mensaje: 'Escriba su mensaje.' },
      email: 'Revise el correo electrónico: parece incompleto.',
      review: 'Revise los campos marcados.',
      sending: 'Enviando mensaje…',
      sent: 'Mensaje enviado. Le responderemos por correo.',
      failed: 'No se pudo enviar el mensaje. Intente de nuevo o escriba a info@tiquiciatech.com.'
    },
    en: {
      required: { nombre: 'Enter your name.', correo: 'Enter your email address.', mensaje: 'Enter your message.' },
      email: 'Check the email address: it looks incomplete.',
      review: 'Check the marked fields.',
      sending: 'Sending message…',
      sent: 'Message sent. We will reply by email.',
      failed: 'The message could not be sent. Try again or email info@tiquiciatech.com.'
    }
  };
  var t = TEXTS[document.documentElement.lang] || TEXTS.es;

  // Con JavaScript, la validación la hace este archivo; sin él, la hace el navegador.
  form.noValidate = true;
  var fields = form.querySelectorAll('input[required], textarea[required]');

  // Devuelve el problema de un campo, o '' si está bien.
  function problem(field) {
    if (!field.value.trim()) return t.required[field.id];
    if (!field.checkValidity()) return t.email;
    return '';
  }

  // Muestra u oculta el mensaje de error debajo del campo.
  function mark(field, text) {
    var id = field.id + '-err';
    var note = document.getElementById(id);
    if (!text) {
      field.classList.remove('invalid');
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement('p');
      note.id = id;
      note.className = 'err';
      field.parentNode.appendChild(note);
    }
    note.textContent = text;
    field.classList.add('invalid');
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', id);
  }

  // Al corregir un campo marcado, el error se quita de inmediato.
  fields.forEach(function (field) {
    field.addEventListener('input', function () {
      if (!field.classList.contains('invalid')) return;
      mark(field, problem(field));
      if (!form.querySelector('.invalid')) setStatus('');
    });
  });

  function setStatus(text, kind) {
    status.textContent = text;
    status.className = 'status' + (kind ? ' ' + kind : '');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Validación: cada campo con problema lleva su propio mensaje.
    var firstBad = null;
    fields.forEach(function (field) {
      var text = problem(field);
      mark(field, text);
      if (text && !firstBad) firstBad = field;
    });
    if (firstBad) {
      setStatus(t.review, 'error');
      firstBad.focus();
      return;
    }

    // Trampa para bots: si el campo oculto viene lleno, no se envía nada.
    if (form.elements['_honey'].value) return;

    var data = {};
    new FormData(form).forEach(function (value, key) {
      if (key !== '_next' && key !== '_honey') data[key] = typeof value === 'string' ? value.trim() : value;
    });

    button.disabled = true;
    setStatus(t.sending);

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (response) {
        return response.json().then(function (body) {
          if (!response.ok || String(body.success) !== 'true') throw new Error(body.message || 'Error');
        });
      })
      .then(function () {
        form.reset();
        setStatus(t.sent, 'ok');
      })
      .catch(function () {
        setStatus(t.failed, 'error');
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();
