(function () {
  'use strict';

  var copyButtons = document.querySelectorAll('[data-copy-email]');

  copyButtons.forEach(function (button) {
    var address = button.getAttribute('data-copy-email');
    var container = button.closest('.contact-email');
    var status = container ? container.querySelector('[data-copy-status]') : null;
    var resetTimer;

    button.hidden = false;

    button.addEventListener('click', function () {
      function announce(message) {
        if (status) {
          status.textContent = message;
        }
      }

      function markCopied() {
        window.clearTimeout(resetTimer);
        button.textContent = 'Copied';
        announce('Email address copied to clipboard.');
        resetTimer = window.setTimeout(function () {
          button.textContent = 'Copy email address';
        }, 2500);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(address).then(markCopied, function () {
          announce('Could not copy automatically. Select the address above instead.');
        });
        return;
      }

      var field = document.createElement('textarea');
      field.value = address;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();

      try {
        if (document.execCommand('copy')) {
          markCopied();
        } else {
          announce('Could not copy automatically. Select the address above instead.');
        }
      } catch (error) {
        announce('Could not copy automatically. Select the address above instead.');
      }

      document.body.removeChild(field);
    });
  });

  var form = document.querySelector('[data-enquiry-form]');

  if (!form) {
    return;
  }

  var formStatus = form.querySelector('[data-form-status]');

  form.addEventListener('submit', function (event) {
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
      return;
    }

    var data = new FormData(form);

    if (String(data.get('hp') || '').trim() !== '') {
      event.preventDefault();
      return;
    }

    event.preventDefault();

    function value(name) {
      return String(data.get(name) || '').trim();
    }

    var name = value('name');
    var email = value('email');
    var organisation = value('organisation');
    var website = value('website');
    var topic = value('topic');
    var message = value('message');
    var subject = 'Website enquiry' + (topic ? ' - ' + topic : '');
    var lines = [
      'Name: ' + name,
      'Email: ' + email
    ];

    if (organisation) {
      lines.push('Organisation: ' + organisation);
    }

    if (website) {
      lines.push('Website: ' + website);
    }

    if (topic) {
      lines.push('What can we help with: ' + topic);
    }

    lines.push('', message);

    var mailto = 'mailto:studio@nift.dev?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\r\n'));

    if (formStatus) {
      formStatus.textContent = 'Opening your email app with the enquiry ready to send. If nothing opens, email studio@nift.dev directly.';
    }

    window.location.href = mailto;
  });
})();
