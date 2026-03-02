const DEMO_PASSWORD = 'password123';

const DEMO_USERS = {
  user1: { name: 'User One', role: 'customer', landing: 'pages/customer/home.html' },
  'test1@gmail.com': { name: 'Test Vendor', role: 'vendor', landing: 'pages/vendor/home.html' },
  admin1: { name: 'Admin One', role: 'admin', landing: 'pages/admin/monitoring.html' },
  financier1: { name: 'Loan Officer One', role: 'financier', landing: 'pages/financier/applications.html' }
};

function showAlert(targetId, type, message) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
}

function clearAlert(targetId) {
  const target = document.getElementById(targetId);
  if (target) target.innerHTML = '';
}

function saveSession(payload) {
  localStorage.setItem('financeLinkSession', JSON.stringify(payload));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem('financeLinkSession') || 'null');
  } catch {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem('financeLinkSession');
}

function initLoginPage() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  const identifierInput = document.getElementById('identifier');
  const passwordInput = document.getElementById('password');
  const togglePassword = document.getElementById('togglePassword');

  togglePassword?.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePassword.innerHTML = isPassword
      ? '<i class="fa-regular fa-eye-slash"></i>'
      : '<i class="fa-regular fa-eye"></i>';
  });

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearAlert('alertArea');

    const identifierRaw = identifierInput.value.trim();
    const identifier = identifierRaw.toLowerCase();
    const password = passwordInput.value;

    let valid = true;

    if (!identifierRaw) {
      identifierInput.classList.add('is-invalid');
      valid = false;
    } else {
      identifierInput.classList.remove('is-invalid');
    }

    if (!password || password.length < 8) {
      passwordInput.classList.add('is-invalid');
      valid = false;
    } else {
      passwordInput.classList.remove('is-invalid');
    }

    if (!valid) {
      showAlert('alertArea', 'danger', 'Please correct the highlighted fields.');
      return;
    }

    const matchedUser = DEMO_USERS[identifier];
    if (!matchedUser) {
      showAlert('alertArea', 'danger', 'User not found. Use one of the demo accounts.');
      return;
    }

    if (password !== DEMO_PASSWORD) {
      showAlert('alertArea', 'danger', 'Invalid password. Use password123.');
      return;
    }

    saveSession({
      identifier,
      name: matchedUser.name,
      role: matchedUser.role,
      loginAt: new Date().toISOString()
    });

    window.location.href = matchedUser.landing;
  });
}

function requireAuth(expectedRole) {
  const session = getSession();
  if (!session || (expectedRole && session.role !== expectedRole)) {
    window.location.href = '../../index.html';
    return null;
  }

  const userName = document.getElementById('activeUser');
  const roleName = document.getElementById('activeRole');
  if (userName) userName.textContent = session.name;
  if (roleName) {
    const roleLabels = {
      customer: 'CUSTOMER',
      vendor: 'VENDOR',
      financier: 'LOAN DEPARTMENT',
      admin: 'ADMIN'
    };
    roleName.textContent = roleLabels[session.role] || session.role.toUpperCase();
  }

  document.querySelectorAll('.js-logout').forEach(btn => {
    btn.addEventListener('click', () => {
      clearSession();
      window.location.href = '../../index.html';
    });
  });

  return session;
}

function initMockForms() {
  document.querySelectorAll('[data-mock-form]').forEach(form => {
    form.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => {
        if (field.value.trim()) field.classList.remove('is-invalid');
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearAlert('alertArea');

      let isValid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          field.classList.add('is-invalid');
          isValid = false;
        }
      });

      if (!isValid) {
        showAlert('alertArea', 'danger', 'Submission failed: complete all required fields.');
        return;
      }

      showAlert('alertArea', 'success', 'Submitted successfully in prototype mode.');
      form.reset();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLoginPage();
  initMockForms();
});
