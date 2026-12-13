// Tiquicia Tech — formulario de contacto
// Envía el mensaje a info@tiquiciatech.com por medio de FormSubmit (https://formsubmit.co).
// Si JavaScript falla o está desactivado, el formulario se envía de la forma tradicional.

(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var form = document.getElementById('contact-form');
  if (!form || !window.fetch) return;

  var status = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');
  var ENDPOINT = 'https://formsubmit.co/ajax/info@tiquiciatech.com';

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
          ? 'Revise el correo electrónico: parece incompleto.'
          : 'Falta completar: ' + form.querySelector('label[for="' + firstBad.id + '"]').textContent.trim() + '.',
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
    setStatus('Enviando mensaje…');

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
        setStatus('Mensaje enviado. Le responderemos por correo.', 'ok');
      })
      .catch(function () {
        setStatus('No se pudo enviar el mensaje. Intente de nuevo o escriba a info@tiquiciatech.com.', 'error');
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();
