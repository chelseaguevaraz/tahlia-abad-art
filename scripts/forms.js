/* DEVELOPER: Chelsea Guevara, IS117-003, Fall 2026 */
// Checks that required fields are filled in, then shows a thank-you message.
// (The form does not send anywhere; this is a class project.)
document.querySelectorAll('.needs-validation').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    form.querySelector('.form-success').classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
});
