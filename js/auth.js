/**
 * SÖL / SAGE STUDIO - CLIENT-SIDE DEMO AUTHENTICATION
 * 
 * NOTE FOR PORTFOLIO / CODE REVIEW:
 * This is a simulated front-end demonstration of user registration, login, and
 * session management using browser localStorage. Passwords are not encrypted or
 * securely hashed because there is no backend server in this static build.
 */

const STORAGE_SESSION_KEY = 'sage_studio_session';
const STORAGE_USERS_KEY = 'sage_studio_users';

// Initial dummy user if none exist
function getRegisteredUsers() {
  try {
    const data = localStorage.getItem(STORAGE_USERS_KEY);
    return data ? JSON.parse(data) : [
      {
        name: 'Elena Dubois',
        email: 'elena@example.com',
        password: 'password123',
        createdAt: '2026-08-16'
      }
    ];
  } catch (e) {
    return [];
  }
}

function saveRegisteredUsers(users) {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}

function getCurrentSession() {
  try {
    const data = localStorage.getItem(STORAGE_SESSION_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
}

function setCurrentSession(user) {
  localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(user));
  // Update header state across site
  if (typeof updateHeaderAuthState === 'function') {
    updateHeaderAuthState();
  }
}

function clearCurrentSession() {
  localStorage.removeItem(STORAGE_SESSION_KEY);
  if (typeof updateHeaderAuthState === 'function') {
    updateHeaderAuthState();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const tabSignIn = document.getElementById('tab-signin-btn');
  const tabSignUp = document.getElementById('tab-signup-btn');
  const formSignIn = document.getElementById('signin-form-wrap');
  const formSignUp = document.getElementById('signup-form-wrap');
  const accountView = document.getElementById('account-view-wrap');
  const formsContainer = document.getElementById('auth-forms-container');

  // Check if already authenticated
  function renderView() {
    const session = getCurrentSession();
    if (session) {
      // Show Account View
      if (formsContainer) formsContainer.style.display = 'none';
      if (accountView) {
        accountView.style.display = 'flex';
        document.getElementById('acc-name').textContent = session.name;
        document.getElementById('acc-email').textContent = session.email;
        const initial = session.name ? session.name.charAt(0).toUpperCase() : 'S';
        document.getElementById('acc-avatar').textContent = initial;
      }
    } else {
      // Show Auth Forms
      if (formsContainer) formsContainer.style.display = 'block';
      if (accountView) accountView.style.display = 'none';
    }
  }

  // Switch Tabs
  if (tabSignIn && tabSignUp) {
    tabSignIn.addEventListener('click', () => {
      tabSignIn.classList.add('active');
      tabSignUp.classList.remove('active');
      if (formSignIn) formSignIn.style.display = 'block';
      if (formSignUp) formSignUp.style.display = 'none';
    });

    tabSignUp.addEventListener('click', () => {
      tabSignUp.classList.add('active');
      tabSignIn.classList.remove('active');
      if (formSignUp) formSignUp.style.display = 'block';
      if (formSignIn) formSignIn.style.display = 'none';
    });
  }

  // Sign In Submission
  const signinForm = document.getElementById('signin-form');
  if (signinForm) {
    signinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('signin-email');
      const passInput = document.getElementById('signin-password');
      const emailGroup = emailInput.closest('.form-group');
      const passGroup = passInput.closest('.form-group');

      let isValid = true;
      const email = emailInput.value.trim();
      const pass = passInput.value.trim();

      if (!email) {
        emailGroup.classList.add('has-error');
        emailInput.classList.add('error');
        isValid = false;
      }

      if (!pass) {
        passGroup.classList.add('has-error');
        passInput.classList.add('error');
        isValid = false;
      }

      if (!isValid) return;

      const users = getRegisteredUsers();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user || user.password !== pass) {
        passGroup.classList.add('has-error');
        passGroup.querySelector('.form-error-msg').textContent = 'Invalid email or password.';
        passInput.classList.add('error');
        return;
      }

      // Successful Login
      setCurrentSession({
        name: user.name,
        email: user.email,
        loggedInAt: new Date().toISOString()
      });

      showToast(`Welcome back, ${user.name}!`);
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 700);
    });
  }

  // Sign Up Submission
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('signup-name');
      const emailInput = document.getElementById('signup-email');
      const passInput = document.getElementById('signup-password');
      const passConfirmInput = document.getElementById('signup-password-confirm');

      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Name validation
      if (!nameInput.value.trim()) {
        nameInput.closest('.form-group').classList.add('has-error');
        nameInput.classList.add('error');
        isValid = false;
      }

      // Email validation
      if (!emailRegex.test(emailInput.value.trim())) {
        emailInput.closest('.form-group').classList.add('has-error');
        emailInput.classList.add('error');
        isValid = false;
      }

      // Password length
      if (passInput.value.length < 6) {
        passInput.closest('.form-group').classList.add('has-error');
        passInput.classList.add('error');
        isValid = false;
      }

      // Password matching
      if (passInput.value !== passConfirmInput.value) {
        passConfirmInput.closest('.form-group').classList.add('has-error');
        passConfirmInput.classList.add('error');
        isValid = false;
      }

      if (!isValid) return;

      const users = getRegisteredUsers();
      const email = emailInput.value.trim().toLowerCase();
      const existing = users.find(u => u.email.toLowerCase() === email);

      if (existing) {
        const eg = emailInput.closest('.form-group');
        eg.classList.add('has-error');
        eg.querySelector('.form-error-msg').textContent = 'An account with this email already exists.';
        emailInput.classList.add('error');
        return;
      }

      // Create user
      const newUser = {
        name: nameInput.value.trim(),
        email: email,
        password: passInput.value,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      saveRegisteredUsers(users);

      // Auto login
      setCurrentSession({
        name: newUser.name,
        email: newUser.email,
        loggedInAt: new Date().toISOString()
      });

      showToast(`Welcome, ${newUser.name}! Atelier account created.`);
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 900);
    });
  }

  // Clear errors on typing
  document.querySelectorAll('.auth-form input').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('error');
      input.closest('.form-group')?.classList.remove('has-error');
    });
  });

  // Sign Out Action
  const signoutBtn = document.getElementById('account-signout-btn');
  if (signoutBtn) {
    signoutBtn.addEventListener('click', () => {
      clearCurrentSession();
      showToast('You have signed out of your account.');
      renderView();
    });
  }

  // Initial render check
  renderView();
});
