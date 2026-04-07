ensureAuthenticated();
applyRoleUI();

const currentUser = getCurrentUser();

const navDashboard = document.getElementById('nav-dashboard');
const navService = document.getElementById('nav-service');
const navNewAppointment = document.getElementById('nav-new-appointment');

const btnNewService = document.getElementById('btn-new-service');
const btnNewAppointment = document.getElementById('btn-new-appointment');

if (currentUser.role === 'client') {
  if (navDashboard) navDashboard.style.display = 'none';
  if (navService) navService.style.display = 'none';

  // Se quiser deixar somente a tela novo agendamento
  if (navNewAppointment) navNewAppointment.style.display = 'block';

  // esconder botões extras
  if (btnNewService) btnNewService.style.display = 'none';
  if (btnNewAppointment) btnNewAppointment.style.display = 'none';
}

ensureAuthenticated();
requireAdmin();


const userInfo = document.getElementById('user-info');
const feedback = document.getElementById('feedback');
const logoutBtn = document.getElementById('logout-btn');
const serviceForm = document.getElementById('service-form');

function setFeedback(message, type = '') {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`.trim();
}

userInfo.textContent = `${currentUser.name} (${currentUser.role})`;

logoutBtn.addEventListener('click', logout);

serviceForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    name: document.getElementById('service-name').value.trim(),
    price: document.getElementById('service-price').value,
    duration_minutes: document.getElementById('service-duration').value,
    description: document.getElementById('service-description').value.trim()
  };

  try {
    setFeedback('Salvando serviço...');
    await request('/services', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    setFeedback('Serviço salvo com sucesso.', 'success');
    serviceForm.reset();

    setTimeout(() => {
      window.location.href = './dashboard.html';
    }, 1000);
  } catch (error) {
    setFeedback(error.message, 'error');
  }
});