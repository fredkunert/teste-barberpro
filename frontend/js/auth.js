function saveSession(authData) {
  localStorage.setItem('token', authData.token);
  localStorage.setItem('user', JSON.stringify(authData.user));
}

function getCurrentUser() {
  const rawUser = localStorage.getItem('user');
  return rawUser ? JSON.parse(rawUser) : null;
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = './login.html';
}

function ensureAuthenticated() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = './login.html';
  }
}

function requireAdmin() {
  const user = getCurrentUser();

  if (!user || user.role !== 'admin') {
    alert('Acesso permitido apenas para administrador.');
    window.location.href = './novo-agendamento.html';
  }
}

function requireClientOrAdmin() {
  const user = getCurrentUser();

  if (!user) {
    window.location.href = './login.html';
  }
}
function applyRoleUI() {
  const user = getCurrentUser();
  if (!user) return;

  if (user.role === 'client') {
    const idsToHide = [
      'nav-dashboard',
      'nav-service',
      'btn-new-service',
      'btn-new-appointment'
    ];

    idsToHide.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        element.style.display = 'none';
      }
    });
  }
}