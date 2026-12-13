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
      email: 'Revise el correo electrónico: parece incompleto.',
      missing: 'Falta completar: ',
      sending: 'Enviando mensaje…',
      sent: 'Mensaje enviado. Le responderemos por correo.',
      failed: 'No se pudo enviar el mensaje. Intente de nuevo o escriba a info@tiquiciatech.com.'
    },
    en: {
      email: 'Check the email address: it looks incomplete.',
      missing: 'Still needed: ',
      sending: 'Sending message…',
      sent: 'Message sent. We will reply by email.',
      failed: 'The message could not be sent. Try again or email info@tiquiciatech.com.'
    }
  };
  var t = TEXTS[document.documentElement.lang] || TEXTS.es;

  function setStatus(text, kind) {
    status.textContent = text;
    status.className = 'status' + (kind ? ' ' + kind : '');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Validación: marca el primer campo con problema y dice qué falta.
    var fields = form.querySelectorAll('input[required], textarea[required]');
    var firstBad = null;
    fields.forEach(function (field) {
      var bad = !field.checkValidity();
      field.classList.toggle('invalid', bad);
      if (bad && !firstBad) firstBad = field;
    });
    if (firstBad) {
      setStatus(
        firstBad.type === 'email' && firstBad.value
          ? t.email
          : t.missing + form.querySelector('label[for="' + firstBad.id + '"]').textContent.trim() + '.',
        'error'
      );
      firstBad.focus();
      return;
    }

    // Trampa para bots: si el campo oculto viene lleno, no se envía nada.
    if (form.elements['_honey'].value) return;

    var data = {};
    new FormData(form).forEach(function (value, key) {
      if (key !== '_next' && key !== '_honey') data[key] = value;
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
