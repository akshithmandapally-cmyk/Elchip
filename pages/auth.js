/* ─── pages/auth.js — Sign in and Sign up Pages ───────────────────────────
   Centered 400px card on light-gray background (#F5F5F5), logo on top.
   Security:
   - No innerHTML, no localStorage storage of passwords or auth tokens
   - TODO(security): Connect form submission to authenticated HTTPS backend API
   ────────────────────────────────────────────────────────────────────────── */

(function() {
  'use strict';

  function createAuthLogo() {
    const logo = document.createElement('a');
    logo.className = 'auth-logo';
    logo.href = '#/';
    logo.setAttribute('aria-label', 'ELCHIP home');

    const mark = document.createElement('span');
    mark.className = 'nav-logo-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = 'E';

    const text = document.createElement('span');
    text.textContent = 'ELCHIP';

    logo.append(mark, text);
    return logo;
  }

  function createField({ id, label, type, autocomplete, required }) {
    const group = document.createElement('div');
    group.className = 'form-group';

    const lbl = document.createElement('label');
    lbl.className = 'form-label';
    lbl.setAttribute('for', id);
    lbl.textContent = label;

    const input = document.createElement('input');
    input.className = 'form-input';
    input.id = id;
    input.name = id;
    input.type = type;
    if (autocomplete) input.setAttribute('autocomplete', autocomplete);
    if (required) input.required = true;

    const err = document.createElement('div');
    err.className = 'form-error';
    err.id = id + '-error';
    err.setAttribute('aria-live', 'polite');

    group.append(lbl, input, err);
    return { group, input, err };
  }

  function setError(input, errEl, msg) {
    errEl.textContent = msg;
    if (msg) {
      input.classList.add('invalid');
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.classList.remove('invalid');
      input.removeAttribute('aria-invalid');
    }
  }

  /* ── SIGN IN ─────────────────────────────────────────────────────────── */
  window.renderSignIn = function(container) {
    const frag = document.createDocumentFragment();
    const page = document.createElement('section');
    page.className = 'auth-page';

    const card = document.createElement('div');
    card.className = 'auth-card';

    const logo = createAuthLogo();

    const h1 = document.createElement('h1');
    h1.textContent = 'Sign in';

    const sub = document.createElement('p');
    sub.className = 'auth-sub';
    sub.textContent = 'Access your ELCHIP engineering account.';

    const statusBox = document.createElement('div');
    statusBox.setAttribute('aria-live', 'polite');

    const form = document.createElement('form');
    form.setAttribute('novalidate', '');

    const emailField = createField({
      id: 'signin-email',
      label: 'Email address',
      type: 'email',
      autocomplete: 'email',
      required: true
    });

    const passField = createField({
      id: 'signin-password',
      label: 'Password',
      type: 'password',
      autocomplete: 'current-password',
      required: true
    });

    const rowBetween = document.createElement('div');
    rowBetween.className = 'form-row-between';

    const forgotLink = document.createElement('a');
    forgotLink.href = '#forgot-password';
    forgotLink.textContent = 'Forgot password?';
    forgotLink.addEventListener('click', (e) => {
      e.preventDefault();
      statusBox.replaceChildren();
      const info = document.createElement('div');
      info.className = 'alert-success';
      info.textContent = 'If an account matches your email address, password reset instructions will be sent.';
      statusBox.appendChild(info);
    });
    rowBetween.appendChild(forgotLink);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.style.width = '100%';
    submitBtn.textContent = 'Sign in';

    form.append(emailField.group, passField.group, rowBetween, submitBtn);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusBox.replaceChildren();
      let valid = true;

      const emailVal = emailField.input.value.trim();
      const passVal = passField.input.value;

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError(emailField.input, emailField.err, 'Enter a valid email address.');
        valid = false;
      } else {
        setError(emailField.input, emailField.err, '');
      }

      if (!passVal || passVal.length < 8) {
        setError(passField.input, passField.err, 'Password must be at least 8 characters.');
        valid = false;
      } else {
        setError(passField.input, passField.err, '');
      }

      if (!valid) return;

      // TODO(security): Replace client-side demo confirmation with HTTPS POST /api/auth/signin
      const msg = document.createElement('div');
      msg.className = 'alert-success';
      msg.textContent = 'Credentials validated. Sign in service is ready for backend connection.';
      statusBox.appendChild(msg);
      passField.input.value = '';
    });

    const footerLink = document.createElement('div');
    footerLink.className = 'auth-footer-link';
    footerLink.textContent = 'Need an account? ';
    const signUpA = document.createElement('a');
    signUpA.href = '#/signup';
    signUpA.textContent = 'Sign up';
    footerLink.appendChild(signUpA);

    card.append(logo, h1, sub, statusBox, form, footerLink);
    page.appendChild(card);
    frag.appendChild(page);
    frag.appendChild(window._buildFooter());
    container.appendChild(frag);
  };

  /* ── SIGN UP ─────────────────────────────────────────────────────────── */
  window.renderSignUp = function(container) {
    const frag = document.createDocumentFragment();
    const page = document.createElement('section');
    page.className = 'auth-page';

    const card = document.createElement('div');
    card.className = 'auth-card';

    const logo = createAuthLogo();

    const h1 = document.createElement('h1');
    h1.textContent = 'Sign up';

    const sub = document.createElement('p');
    sub.className = 'auth-sub';
    sub.textContent = 'Create an ELCHIP account.';

    const statusBox = document.createElement('div');
    statusBox.setAttribute('aria-live', 'polite');

    const form = document.createElement('form');
    form.setAttribute('novalidate', '');

    const nameField = createField({
      id: 'signup-name',
      label: 'Full name',
      type: 'text',
      autocomplete: 'name',
      required: true
    });

    const emailField = createField({
      id: 'signup-email',
      label: 'Email address',
      type: 'email',
      autocomplete: 'email',
      required: true
    });

    // Password with show/hide toggle
    const passGroup = document.createElement('div');
    passGroup.className = 'form-group';
    const passLabel = document.createElement('label');
    passLabel.className = 'form-label';
    passLabel.setAttribute('for', 'signup-password');
    passLabel.textContent = 'Password';

    const passWrap = document.createElement('div');
    passWrap.className = 'password-wrap';
    const passInput = document.createElement('input');
    passInput.className = 'form-input';
    passInput.id = 'signup-password';
    passInput.name = 'signup-password';
    passInput.type = 'password';
    passInput.setAttribute('autocomplete', 'new-password');
    passInput.required = true;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'password-toggle';
    toggleBtn.textContent = 'Show';
    toggleBtn.setAttribute('aria-label', 'Show password');
    toggleBtn.addEventListener('click', () => {
      const showing = passInput.type === 'text';
      passInput.type = showing ? 'password' : 'text';
      toggleBtn.textContent = showing ? 'Show' : 'Hide';
      toggleBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    });

    passWrap.append(passInput, toggleBtn);
    const passErr = document.createElement('div');
    passErr.className = 'form-error';
    passErr.setAttribute('aria-live', 'polite');
    passGroup.append(passLabel, passWrap, passErr);

    const confirmField = createField({
      id: 'signup-confirm',
      label: 'Confirm password',
      type: 'password',
      autocomplete: 'new-password',
      required: true
    });

    // Terms checkbox
    const termsGroup = document.createElement('div');
    termsGroup.className = 'form-group';
    const termsLabel = document.createElement('label');
    termsLabel.className = 'checkbox-label';
    const termsCheck = document.createElement('input');
    termsCheck.type = 'checkbox';
    termsCheck.id = 'signup-terms';
    const termsText = document.createElement('span');
    termsText.textContent = 'I agree to the ';
    const termsA = document.createElement('a');
    termsA.href = '#/terms';
    termsA.textContent = 'Terms and Conditions';
    const andText = document.createTextNode(' and ');
    const privA = document.createElement('a');
    privA.href = '#/privacy';
    privA.textContent = 'Privacy Policy';
    termsText.append(termsA, andText, privA, document.createTextNode('.'));
    termsLabel.append(termsCheck, termsText);

    const termsErr = document.createElement('div');
    termsErr.className = 'form-error';
    termsErr.setAttribute('aria-live', 'polite');
    termsGroup.append(termsLabel, termsErr);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.style.width = '100%';
    submitBtn.textContent = 'Create account';

    form.append(nameField.group, emailField.group, passGroup, confirmField.group, termsGroup, submitBtn);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusBox.replaceChildren();
      let valid = true;

      const nameVal = nameField.input.value.trim();
      const emailVal = emailField.input.value.trim();
      const passVal = passInput.value;
      const confirmVal = confirmField.input.value;

      if (!nameVal || nameVal.length < 2) {
        setError(nameField.input, nameField.err, 'Enter your full name.');
        valid = false;
      } else {
        setError(nameField.input, nameField.err, '');
      }

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError(emailField.input, emailField.err, 'Enter a valid email address.');
        valid = false;
      } else {
        setError(emailField.input, emailField.err, '');
      }

      if (!passVal || passVal.length < 8) {
        setError(passInput, passErr, 'Password must be at least 8 characters.');
        valid = false;
      } else {
        setError(passInput, passErr, '');
      }

      if (confirmVal !== passVal || !confirmVal) {
        setError(confirmField.input, confirmField.err, 'Passwords do not match.');
        valid = false;
      } else {
        setError(confirmField.input, confirmField.err, '');
      }

      if (!termsCheck.checked) {
        termsErr.textContent = 'You must agree to the Terms and Privacy Policy.';
        valid = false;
      } else {
        termsErr.textContent = '';
      }

      if (!valid) return;

      // TODO(security): Replace client-side demo confirmation with HTTPS POST /api/auth/signup
      const msg = document.createElement('div');
      msg.className = 'alert-success';
      msg.textContent = 'Account details validated. Registration is ready for backend connection.';
      statusBox.appendChild(msg);
      passInput.value = '';
      confirmField.input.value = '';
    });

    const footerLink = document.createElement('div');
    footerLink.className = 'auth-footer-link';
    footerLink.textContent = 'Already have an account? ';
    const signInA = document.createElement('a');
    signInA.href = '#/signin';
    signInA.textContent = 'Sign in';
    footerLink.appendChild(signInA);

    card.append(logo, h1, sub, statusBox, form, footerLink);
    page.appendChild(card);
    frag.appendChild(page);
    frag.appendChild(window._buildFooter());
    container.appendChild(frag);
  };

  window.renderAuth = window.renderSignIn;
})();
