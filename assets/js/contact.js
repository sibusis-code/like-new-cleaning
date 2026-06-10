/* ==========================================================================
   LikeNew Cleaning Services - Contact Page
   Handles: client-side validation and AJAX submission to forms/contact.php
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = document.getElementById('form-submit');
  const messageBox = document.getElementById('form-message');

  function showMessage(text, type) {
    if (!messageBox) return;
    messageBox.textContent = text;
    messageBox.classList.remove('hidden', 'bg-green-50', 'text-green-700', 'bg-red-50', 'text-red-700');
    if (type === 'success') {
      messageBox.classList.add('bg-green-50', 'text-green-700');
    } else {
      messageBox.classList.add('bg-red-50', 'text-red-700');
    }
    messageBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.innerHTML = isLoading
      ? '<span class="spinner"></span> Sending...'
      : '<span class="btn-text"><i class="fa-solid fa-paper-plane"></i> Send Message</span>';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Honeypot check - if filled, silently treat as success without sending
    const honeypot = form.querySelector('#website');
    if (honeypot && honeypot.value.trim() !== '') {
      form.reset();
      showMessage('Thank you! Your message has been sent. We will get back to you shortly.', 'success');
      return;
    }

    // Basic required-field validation
    const requiredFields = form.querySelectorAll('[required]');
    let firstInvalid = null;

    requiredFields.forEach(function (field) {
      if (!field.value || field.value.trim() === '') {
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (firstInvalid) {
      showMessage('Please fill in all required fields before submitting.', 'error');
      firstInvalid.focus();
      return;
    }

    const emailField = form.querySelector('#email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField && !emailPattern.test(emailField.value.trim())) {
      showMessage('Please enter a valid email address.', 'error');
      emailField.focus();
      return;
    }

    setLoading(true);

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'X-Requested-With': 'XMLHttpRequest' }
    })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        setLoading(false);
        if (data && data.success) {
          form.reset();
          showMessage(data.message || 'Thank you! Your message has been sent. We will get back to you shortly.', 'success');
        } else {
          showMessage((data && data.message) || 'Something went wrong. Please try again or contact us via WhatsApp.', 'error');
        }
      })
      .catch(function () {
        setLoading(false);
        showMessage('We could not send your message. Please try again or contact us directly via WhatsApp or phone.', 'error');
      });
  });

});
