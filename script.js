const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const statusMessage = document.getElementById('statusMessage');

function showMessage(text, type = '') {
  statusMessage.textContent = text;
  statusMessage.className = 'status-message';
  if (type) statusMessage.classList.add(type);
}

// Перемикання між Sign in та Sign up
document.querySelectorAll('[data-switch]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = el.getAttribute('data-switch');

    signInForm.classList.toggle('is-active', targetId === 'signInForm');
    signUpForm.classList.toggle('is-active', targetId === 'signUpForm');
    showMessage('');
  });
});

// Показ / приховування пароля
document.querySelectorAll('.toggle-password').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.getAttribute('data-target'));
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  });
});

// Обробка форми Sign in
signInForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const login = document.getElementById('loginInput').value.trim();
  const password = document.getElementById('signInPassword').value.trim();

  if (!login || !password) {
    showMessage('Please fill in both login and password.', 'is-error');
    return;
  }

  showMessage(`Welcome back, ${login}!`, 'is-success');
});

// Обробка форми Sign up
signUpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('signUpEmail').value.trim();
  const password = document.getElementById('signUpPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const termsChecked = document.getElementById('termsCheck').checked;

  if (!fullName || !email || !password || !confirmPassword) {
    showMessage('Please fill in all fields.', 'is-error');
    return;
  }

  if (password.length < 8) {
    showMessage('Password must be at least 8 characters long.', 'is-error');
    return;
  }

  if (password !== confirmPassword) {
    showMessage('Passwords do not match.', 'is-error');
    return;
  }

  if (!termsChecked) {
    showMessage('Please agree to the Terms of Service and Privacy Policy.', 'is-error');
    return;
  }

  showMessage(`Account created for ${fullName}!`, 'is-success');
});

// Демо-обробники для Google і Forgot password
document.getElementById('googleSignIn').addEventListener('click', () => {
  showMessage('Google Sign-In clicked (demo).', 'is-success');
});

document.getElementById('googleSignUp').addEventListener('click', () => {
  showMessage('Google Sign-Up clicked (demo).', 'is-success');
});

document.getElementById('forgotPasswordLink').addEventListener('click', (e) => {
  e.preventDefault();
  showMessage('Password reset link would be sent to your email.', 'is-success');
});