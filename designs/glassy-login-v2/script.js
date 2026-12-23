(() => {
  const card = document.getElementById('authCard');
  const form = document.getElementById('authForm');
  const status = document.getElementById('formStatus');
  const title = document.getElementById('formTitle');
  const subtitle = document.getElementById('formSubtitle');
  const kicker = document.getElementById('formKicker');
  const submitLabel = document.getElementById('submitLabel');
  const password = document.getElementById('password');
  const nameInput = document.getElementById('name');
  const email = document.getElementById('email');
  const strength = document.getElementById('passwordStrength');
  const modeButtons = [...document.querySelectorAll('.mode-option')];
  let mode = 'login';

  const copy = {
    login: { kicker:'YOUR SPACE IS READY', title:'Welcome <span>back.</span>', subtitle:'Enter your details to access your account.', button:'Sign in to your space', visual:'A BETTER WAY TO BEGIN' },
    signup: { kicker:'START SOMETHING GOOD', title:'Create your <span>space.</span>', subtitle:'A few details and you are on your way.', button:'Create your account', visual:'A FRESH PAGE TO FILL' },
    recovery: { kicker:'NO WORRIES', title:'Find your <span>way back.</span>', subtitle:'Enter your email and we will show you the next step.', button:'Continue with email', visual:'YOUR SPACE IS STILL HERE' }
  };

  function setMode(next) {
    mode = next;
    card.dataset.mode = mode;
    const c = copy[mode];
    kicker.textContent = c.kicker;
    title.innerHTML = c.title;
    subtitle.textContent = c.subtitle;
    submitLabel.textContent = c.button;
    modeButtons.forEach(button => {
      const active = button.dataset.mode === mode;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    password.autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
    password.required = mode !== 'recovery';
    nameInput.required = mode === 'signup';
    document.getElementById('visualCopy').querySelector('.visual-kicker').textContent = c.visual;
    status.textContent = '';
    clearErrors();
    if (mode === 'recovery') email.focus({ preventScroll:true });
  }

  function clearErrors() {
    document.querySelectorAll('.field').forEach(field => field.classList.remove('invalid','valid'));
    document.querySelectorAll('.field-error').forEach(error => error.textContent = '');
  }

  function setError(input, message) {
    const field = input.closest('.field');
    field.classList.toggle('invalid', Boolean(message));
    field.classList.toggle('valid', !message && input.value.trim().length > 0);
    const error = field.querySelector('.field-error');
    if (error) error.textContent = message;
  }

  function validate() {
    clearErrors();
    let firstInvalid = null;
    if (mode === 'signup' && nameInput.value.trim().length < 2) {
      setError(nameInput, 'Please enter your name.');
      firstInvalid = nameInput;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setError(email, 'Enter a valid email address.');
      firstInvalid ||= email;
    } else setError(email, '');
    if (mode !== 'recovery' && password.value.length < 8) {
      setError(password, 'Use at least 8 characters.');
      firstInvalid ||= password;
    } else if (mode !== 'recovery') setError(password, '');
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));
  document.getElementById('forgotLink').addEventListener('click', () => setMode('recovery'));
  document.getElementById('togglePassword').addEventListener('click', event => {
    const visible = password.type === 'password';
    password.type = visible ? 'text' : 'password';
    event.currentTarget.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    event.currentTarget.innerHTML = visible
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M10.6 6.2A10.7 10.7 0 0 1 12 6c6.1 0 9.5 6 9.5 6a15 15 0 0 1-3.1 3.7M6.2 6.3C3.8 7.8 2.5 12 2.5 12s3.4 6 9.5 6c1 0 2-.2 2.8-.5"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/></svg>';
  });

  password.addEventListener('input', () => {
    const value = password.value;
    const score = value.length < 8 ? 0 : Math.min(4, [/[a-z]/.test(value), /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9]/.test(value)].filter(Boolean).length + (value.length >= 12 ? 1 : 0));
    strength.dataset.level = String(score);
    const hint = strength.querySelector('small');
    hint.textContent = score >= 3 ? 'Good password strength' : 'Use 8+ characters and mix character types';
  });

  [nameInput,email,password].forEach(input => input.addEventListener('input', () => {
    input.closest('.field').classList.remove('invalid');
    const error = input.closest('.field').querySelector('.field-error');
    if (error) error.textContent = '';
    status.textContent = '';
  }));

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validate()) {
      status.textContent = 'Check the highlighted fields and try again.';
      status.style.color = '#ffabb7';
      return;
    }
    status.style.color = '#c7e9d4';
    status.textContent = mode === 'recovery'
      ? 'Demo only: connect a password-reset service to continue.'
      : mode === 'signup'
        ? 'Looks good! Connect an authentication provider to create the account.'
        : 'Details validated. Connect your authentication provider to sign in.';
  });

  document.getElementById('socialButton').addEventListener('click', () => {
    status.style.color = '#d7c9ff';
    status.textContent = 'Google sign-in is a visual placeholder. Configure OAuth to enable it.';
  });

  const stage = document.querySelector('.stage');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stage && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    stage.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      if (event.clientY >= rect.top - 30 && event.clientY <= rect.bottom + 30) {
        card.style.transform = `perspective(1200px) rotateY(${x * 2.4}deg) rotateX(${-y * 2.1}deg) translateY(-2px)`;
      } else card.style.transform = '';
    });
    stage.addEventListener('pointerleave', () => { card.style.transform = ''; });
  }
})();