const appointmentRepository = require('../repositories/appointmentRepository');
const serviceRepository = require('../repositories/serviceRepository');
const userRepository = require('../repositories/userRepository');

class DashboardService {
  async getSummary(currentUser) {
    const services = await serviceRepository.findAll('');
    const appointments = await appointmentRepository.findAll(
      currentUser.role === 'client' ? { client_id: currentUser.id } : {}
    );

    const clients = currentUser.role === 'admin' ? await userRepository.listClients() : [];

    return {
      user: currentUser,
      totals: {
        services: services.length,
        appointments: appointments.length,
        clients: clients.length,
        scheduled: appointments.filter(item => item.status === 'agendado').length,
        completed: appointments.filter(item => item.status === 'concluido').length,
        cancelled: appointments.filter(item => item.status === 'cancelado').length
      }
    };
  }
}

module.exports = new DashboardService();