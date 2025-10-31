document.addEventListener('DOMContentLoaded', function() {
  const inputs = document.querySelectorAll('.user-info input[type="text"]');
  const submitButton = document.querySelector('.message-btn');
  const nameInput = document.querySelector('.name');
  const emailInput = document.querySelector('.email');
  const subjectInput = document.querySelector('.subject');
  const messageInput = document.querySelector('.message');

  inputs.forEach(input => {
    input.addEventListener('input', function() {
      if (this.value.trim() !== '') {
        this.classList.add('typing');
      } else {
        this.classList.remove('typing');
      }
    });

    input.addEventListener('blur', function() {
      if (this.value.trim() === '') {
        this.classList.remove('typing');
      }
    });

    input.addEventListener('focus', function() {
      this.style.borderColor = '#d4a574';
    });
  });

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  submitButton.addEventListener('click', function(e) {
    e.preventDefault();

    const fields = [
      {input: nameInput, valid: nameInput.value.trim() !== ''},
      {input: emailInput, valid: emailInput.value.trim() !== '' && isValidEmail(emailInput.value.trim())},
      {input: subjectInput, valid: subjectInput.value.trim() !== ''},
      {input: messageInput, valid: messageInput.value.trim() !== ''}
    ];

    let allValid = true;

    document.querySelectorAll('.input-icon').forEach(icon => icon.remove());

    fields.forEach(field => {
      if (!field.valid) {
        allValid = false;
        const icon = document.createElement('img');
        icon.src = 'assets/cancel.png';
        icon.className = 'input-icon cancel-icon';
        field.input.parentNode.insertBefore(icon, field.input);
        field.input.classList.add('invalid');
      } else {
        field.input.classList.remove('invalid');
      }
    });

    if (allValid) {
      submitButton.classList.add('loading');
      let loadingIcon = document.createElement('img');
      loadingIcon.src = 'assets/reload.png';
      loadingIcon.className = 'button-loading';
      loadingIcon.id = 'global-loading-icon';
      submitButton.insertAdjacentElement('afterend', loadingIcon);
      submitButton.textContent = 'Sending...';

      setTimeout(() => {
        submitButton.classList.remove('loading');
        submitButton.textContent = 'Send a message';
        const icon = document.getElementById('global-loading-icon');
        if (icon) icon.remove();
        showSuccessMessage();
        clearForm();
      }, 2000);
    } else {
      setTimeout(() => {
        fields.forEach(f => f.input.classList.remove('invalid'));
        document.querySelectorAll('.input-icon').forEach(icon => icon.remove());
      }, 3000);
    }
  });

  function showSuccessMessage() {
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) existingMessage.remove();

    const successMessage = document.createElement('div');
    successMessage.className = 'success-message show';
    successMessage.textContent = 'Your message was sent successfully. Thanks.';
    submitButton.insertAdjacentElement('afterend', successMessage);

    setTimeout(() => {
      successMessage.classList.remove('show');
      setTimeout(() => successMessage.remove(), 300);
    }, 5000);
  }

  function clearForm() {
    inputs.forEach(input => {
      input.value = '';
      input.classList.remove('typing');
    });
  }
});
