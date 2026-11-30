(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.noValidate = true;
  var mode = form.getAttribute('data-mode');
  var fallbackEmail = form.getAttribute('data-email') || '';
  var status = document.getElementById('form-status');
  var button = document.getElementById('form-submit');
  var formFallbacks = document.getElementById('form-fallbacks');
  var mailtoFallback = document.getElementById('mailto-fallback');
  var gmailFallback = document.getElementById('gmail-fallback');
  var copyMessage = document.getElementById('copy-message');
  var field = {
    name: form.querySelector('[name="name"]'),
    email: form.querySelector('[name="email"]'),
    message: form.querySelector('[name="message"]')
  };
  var trap = form.querySelector('[name="_gotcha"]');

  function setStatus(text, state) {
    status.textContent = text;
    if (state) status.setAttribute('data-state', state); else status.removeAttribute('data-state');
  }

  function setError(key, text) {
    var input = field[key];
    var out = document.getElementById('err-' + key);
    if (text) {
      input.setAttribute('aria-invalid', 'true');
      out.textContent = text;
      out.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      out.textContent = '';
      out.hidden = true;
    }
  }

  function validate() {
    var bad = [];
    var name = field.name.value.trim();
    var email = field.email.value.trim();
    var message = field.message.value.trim();
    setError('name', name ? '' : 'Please enter your name.');
    if (!name) bad.push('name');
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    setError('email', okEmail ? '' : 'Please enter a valid email address.');
    if (!okEmail) bad.push('email');
    var okMessage = message.length >= 20;
    setError('message', okMessage ? '' : 'Please write at least 20 characters so I know what you need.');
    if (!okMessage) bad.push('message');
    if (bad.length) field[bad[0]].focus();
    return bad.length === 0;
  }

  function buildMessage() {
    var name = field.name.value.trim();
    var email = field.email.value.trim();
    var message = field.message.value.trim();
    var subject = 'Portfolio enquiry from ' + name;
    var body = message + '\r\n\r\n' + name + '\r\n' + email;
    return {
      subject: subject,
      body: body,
      text: 'Subject: ' + subject + '\r\n\r\n' + body,
      mailto: 'mailto:' + fallbackEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body),
      gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(fallbackEmail) +
        '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    };
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        done(true);
      }).catch(function () {
        done(fallbackCopy(text));
      });
    } else {
      done(fallbackCopy(text));
    }
  }

  if (copyMessage) {
    copyMessage.addEventListener('click', function () {
      if (!validate()) {
        setStatus('Please fix the fields marked above.', 'error');
        return;
      }
      var message = buildMessage();
      copyText(message.text, function (copied) {
        if (copied) {
          setStatus('Message copied. Paste it into your email app and send it to ' + fallbackEmail + '.', 'ok');
        } else {
          field.message.focus();
          field.message.select();
          setStatus('Copy is unavailable. The message has been selected, so you can copy it manually.', 'error');
        }
      });
    });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    setStatus('', '');
    if (trap && trap.value) return;
    if (!validate()) {
      setStatus('Please fix the fields marked above.', 'error');
      if (formFallbacks) formFallbacks.hidden = true;
      return;
    }

    if (mode === 'mailto') {
      var message = buildMessage();
      if (mailtoFallback) mailtoFallback.href = message.mailto;
      if (gmailFallback) gmailFallback.href = message.gmail;
      if (formFallbacks) formFallbacks.hidden = false;
      setStatus('Opening your email app. If nothing opens, use one of the options below.', 'ok');
      try {
        window.location.href = message.mailto;
      } catch (e) {
        setStatus('Your email app could not be opened. Use one of the options below instead.', 'error');
      }
      return;
    }

    var label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending';
    setStatus('Sending your message.', '');
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (res.ok && data.success !== false && data.ok !== false) {
            form.reset();
            setStatus('Message sent. I will reply to the email address you gave.', 'ok');
          } else {
            setStatus('The message was not sent. Please try again, or write to ' + fallbackEmail + '.', 'error');
          }
        });
      })
      .catch(function () {
        setStatus('The message was not sent. Please try again, or write to ' + fallbackEmail + '.', 'error');
      })
      .then(function () { button.disabled = false; button.textContent = label; });
  });
})();