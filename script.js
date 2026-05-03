document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  const successToast = document.querySelector('.success__state');

  const fields = {
    'first-name': {
      el: document.getElementById('first-name'),
      error: document.getElementById('first-name-error'),
      validate: (v) => v.trim() !== '',
    },
    'last-name': {
      el: document.getElementById('last-name'),
      error: document.getElementById('last-name-error'),
      validate: (v) => v.trim() !== '',
    },
    email: {
      el: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    },
    message: {
      el: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (v) => v.trim() !== '',
    },
  };

  function setError(field, hasError) {
    field.el.style.borderColor = hasError ? 'var(--red)' : '';
    field.error.style.display = hasError ? 'block' : 'none';
  }

  function validateQueryType() {
    const selected = document.querySelector('input[name="query-type"]:checked');
    const error = document.getElementById('query-type-error');
    const hasError = !selected;
    error.style.display = hasError ? 'block' : 'none';
    return !hasError;
  }

  function validateConsent() {
    const consent = document.getElementById('consent');
    const error = document.getElementById('consent-error');
    const hasError = !consent.checked;
    error.style.display = hasError ? 'block' : 'none';
    return !hasError;
  }

  Object.values(fields).forEach((field) => {
    field.el.addEventListener('input', () => {
      if (field.error.style.display === 'block') {
        setError(field, !field.validate(field.el.value));
      }
    });
  });

  document.querySelectorAll('input[name="query-type"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      document.getElementById('query-type-error').style.display = 'none';
    });
  });

  document.getElementById('consent').addEventListener('change', () => {
    if (document.getElementById('consent-error').style.display === 'block') {
      validateConsent();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    Object.values(fields).forEach((field) => {
      const hasError = !field.validate(field.el.value);
      setError(field, hasError);
      if (hasError) isValid = false;
    });

    if (!validateQueryType()) isValid = false;
    if (!validateConsent()) isValid = false;

    if (!isValid) return;

    successToast.style.display = 'block';
    successToast.style.position = 'fixed';
    successToast.style.top = '1.5rem';
    successToast.style.left = '50%';
    successToast.style.transform = 'translateX(-50%)';
    successToast.style.zIndex = '999';
    successToast.style.width = 'max-content';
    successToast.style.maxWidth = '90vw';
    successToast.style.textAlign = 'left';

    form.reset();
    Object.values(fields).forEach((field) => (field.el.style.borderColor = ''));

    setTimeout(() => {
      successToast.style.display = 'none';
    }, 5000);
  });
});