(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var TO = 'divineelectricsllc@gmail.com';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var f = form.elements;
    var subject = 'Website inquiry: ' + f.service.value + (f.business.value ? ' (' + f.business.value + ')' : '');
    var body =
      'Name: ' + f.name.value + '\n' +
      'Business: ' + f.business.value + '\n' +
      'Phone: ' + f.phone.value + '\n' +
      'Email: ' + f.email.value + '\n' +
      'Service: ' + f.service.value + '\n\n' +
      f.message.value + '\n';
    var href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    window.location.href = href;
    document.getElementById('form-msg').textContent =
      'Your email app should open with the message ready to send. If it does not, email ' + TO + ' or call 305-609-9319.';
  });
})();
