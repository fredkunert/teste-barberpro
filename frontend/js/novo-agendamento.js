ensureAuthenticated();
applyRoleUI();

const currentUser = getCurrentUser();

const userInfo = document.getElementById('user-info');
const feedback = document.getElementById('feedback');
const logoutBtn = document.getElementById('logout-btn');
const appointmentForm = document.getElementById('appointment-form');
const appointmentServiceSelect = document.getElementById('appointment-service');
const clientAppointmentsList = document.getElementById('client-appointments-list');

function setFeedback(message, type = '') {
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `feedback ${type}`.trim();
}

function renderClientAppointments(items) {
  if (!clientAppointmentsList) return;

  if (!items || !items.length) {
    clientAppointmentsList.innerHTML =
      '<div class="empty-state">Você ainda não possui agendamentos.</div>';
    return;
  }

  clientAppointmentsList.innerHTML = items.map(item => `
    <article class="client-appointment-card">
      <span class="badge ${item.status}">${item.status}</span>
      <h4>${item.service_name}</h4>
      <p><strong>Data:</strong> ${item.appointment_date}</p>
      <p><strong>Hora:</strong> ${item.appointment_time}</p>
      <p><strong>Observações:</strong> ${item.notes || 'Sem observações'}</p>
    </article>
  `).join('');
}

async function loadServices() {
  const services = await request('/services');

  if (!appointmentServiceSelect) return;

  appointmentServiceSelect.innerHTML = services.map(item => `
    <option value="${item.id}">
      ${item.name} - R$ ${Number(item.price).toFixed(2)}
    </option>
  `).join('');
}

async function loadClientAppointments() {
  try {
    const appointments = await request('/appointments');
    console.log('Agendamentos recebidos:', appointments);
    renderClientAppointments(appointments);
  } catch (error) {
    console.error('Erro ao carregar agendamentos:', error);
    if (clientAppointmentsList) {
      clientAppointmentsList.innerHTML =
        '<div class="empty-state">Erro ao carregar seus agendamentos.</div>';
    }
  }
}

if (appointmentForm) {
  appointmentForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const payload = {
      service_id: document.getElementById('appointment-service').value,
      appointment_date: document.getElementById('appointment-date').value,
      appointment_time: document.getElementById('appointment-time').value,
      notes: document.getElementById('appointment-notes').value.trim()
    };

    try {
      setFeedback('Salvando agendamento...');

      await request('/appointments', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      setFeedback('Agendamento salvo com sucesso.', 'success');
      appointmentForm.reset();

      await loadClientAppointments();
    } catch (error) {
      setFeedback(error.message, 'error');
    }
  });
}

async function bootstrap() {
  try {
    if (userInfo) {
      userInfo.textContent = `${currentUser.name} (${currentUser.role})`;
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', logout);
    }

    await loadServices();
    await loadClientAppointments();
  } catch (error) {
    console.error(error);
    setFeedback(error.message, 'error');
  }
}

bootstrap();