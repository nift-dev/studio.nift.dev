(function () {
  'use strict';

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

    event.preventDefault();

    var data = new FormData(form);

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
      formStatus.textContent = 'Your email app should open with the enquiry ready to send. If nothing happens, email studio@nift.dev directly.';
    }

    window.location.href = mailto;
  });
})();
