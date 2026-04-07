ensureAuthenticated();

const currentUser = getCurrentUser();

if (currentUser.role === 'client') {
  window.location.href = './novo-agendamento.html';
}

applyRoleUI();

const userInfo = document.getElementById('user-info');
const globalFeedback = document.getElementById('global-feedback');
const appointmentsList = document.getElementById('appointments-list');
const logoutBtn = document.getElementById('logout-btn');

const appointmentSearch = document.getElementById('appointment-search');
const appointmentDateFilter = document.getElementById('appointment-date-filter');
const appointmentStatusFilter = document.getElementById('appointment-status-filter');

function setGlobalFeedback(message, type = '') {
  globalFeedback.textContent = message;
  globalFeedback.className = `feedback ${type}`.trim();
}

function renderAppointments(items) {
  if (!items.length) {
    appointmentsList.innerHTML = '<div class="empty-state">Nenhum agendamento encontrado.</div>';
    return;
  }

  appointmentsList.innerHTML = items.map(item => `
    <article class="list-card">
      <span class="badge ${item.status}">${item.status}</span>
      <h3>${item.service_name}</h3>
      <p><strong>Cliente:</strong> ${item.client_name}</p>
      <p><strong>Data:</strong> ${item.appointment_date}</p>
      <p><strong>Hora:</strong> ${item.appointment_time}</p>
      <p><strong>Telefone:</strong> ${item.client_phone}</p>
      <p><strong>Observações:</strong> ${item.notes || 'Sem observações'}</p>
    </article>
  `).join('');
}

async function loadAppointments() {
  const params = new URLSearchParams();

  if (appointmentSearch.value.trim()) {
    params.append('search', appointmentSearch.value.trim());
  }

  if (appointmentDateFilter.value) {
    params.append('date', appointmentDateFilter.value);
  }

  if (appointmentStatusFilter.value) {
    params.append('status', appointmentStatusFilter.value);
  }

  const queryString = params.toString();
  const path = queryString ? `/appointments?${queryString}` : '/appointments';

  const data = await request(path);
  renderAppointments(data);
}

async function bootstrap() {
  try {
    userInfo.textContent = `${currentUser.name} (${currentUser.role})`;
    setGlobalFeedback('Carregando...');
    await loadAppointments();
    setGlobalFeedback('Agendamentos carregados.', 'success');
  } catch (error) {
    setGlobalFeedback(error.message, 'error');
  }
}

if (appointmentSearch) {
  appointmentSearch.addEventListener('input', loadAppointments);
}

if (appointmentDateFilter) {
  appointmentDateFilter.addEventListener('change', loadAppointments);
}

if (appointmentStatusFilter) {
  appointmentStatusFilter.addEventListener('change', loadAppointments);
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', logout);
}

bootstrap();