const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const feedback = document.getElementById('feedback');
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');

function setFeedback(message, type = '') {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`.trim();
}

function switchTab(mode) {
  const isLogin = mode === 'login';

  if (loginForm) {
    loginForm.classList.toggle('hidden', !isLogin);
  }

  if (registerForm) {
    registerForm.classList.toggle('hidden', isLogin);
  }

  if (tabLogin) {
    tabLogin.classList.toggle('active', isLogin);
  }

  if (tabRegister) {
    tabRegister.classList.toggle('active', !isLogin);
  }

  setFeedback('');
}

if (tabLogin) {
  tabLogin.addEventListener('click', () => switchTab('login'));
}

if (tabRegister) {
  tabRegister.addEventListener('click', () => switchTab('register'));
}

if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
      setFeedback('Entrando...');

      const data = await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: document.getElementById('login-email').value.trim(),
          password: document.getElementById('login-password').value.trim()
        })
      });

      saveSession(data);
      setFeedback('Login realizado com sucesso.', 'success');

      if (data.user.role === 'client') {
        window.location.href = './novo-agendamento.html';
      } else {
        window.location.href = './dashboard.html';
      }
    } catch (error) {
      setFeedback(error.message, 'error');
    }
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const payload = {
      name: document.getElementById('register-name').value.trim(),
      phone: document.getElementById('register-phone').value.trim(),
      email: document.getElementById('register-email').value.trim(),
      password: document.getElementById('register-password').value.trim(),
      role: document.getElementById('register-role').value
    };

    try {
      setFeedback('Cadastrando usuário...');

      await request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      setFeedback('Cadastro realizado. Agora faça login.', 'success');
      registerForm.reset();
      switchTab('login');
    } catch (error) {
      setFeedback(error.message, 'error');
    }
  });
}