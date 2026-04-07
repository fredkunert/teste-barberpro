const AppError = require('../utils/AppError');
const appointmentRepository = require('../repositories/appointmentRepository');
const serviceRepository = require('../repositories/serviceRepository');

class AppointmentService {
  async create(data, currentUser) {
    const { appointment_date, appointment_time, service_id, notes } = data;

    if (!appointment_date || !appointment_time || !service_id) {
      throw new AppError('Data, horário e serviço são obrigatórios.', 400);
    }

    const service = await serviceRepository.findById(service_id);
    if (!service) {
      throw new AppError('Serviço não encontrado.', 404);
    }

    try {
      return await appointmentRepository.create({
        appointment_date,
        appointment_time,
        status: 'agendado',
        notes: notes || '',
        client_id: currentUser.id,
        service_id: Number(service_id),
        created_at: new Date().toISOString()
      });
    } catch (error) {
      if (error.code === '23505') {
        throw new AppError(
          'Já existe um agendamento para esse serviço nesse horário.',
          400
        );
      }
      throw error;
    }
  }

  async list(filters, currentUser) {
    const repoFilters = {
      status: filters.status || '',
      date: filters.date || '',
      search: filters.search || ''
    };

    if (currentUser.role === 'client') {
      repoFilters.client_id = currentUser.id;
    }

    return await appointmentRepository.findAll(repoFilters);
  }

  async update(id, data, currentUser) {
    const existing = await appointmentRepository.findById(id);
    if (!existing) {
      throw new AppError('Agendamento não encontrado.', 404);
    }

    if (
      currentUser.role === 'client' &&
      Number(existing.client_id) !== Number(currentUser.id)
    ) {
      throw new AppError('Você não pode editar este agendamento.', 403);
    }

    const nextStatus =
      currentUser.role === 'client'
        ? 'agendado'
        : (data.status || existing.status);

    try {
      const updated = await appointmentRepository.update(id, {
        appointment_date: data.appointment_date || existing.appointment_date,
        appointment_time: data.appointment_time || existing.appointment_time,
        status: nextStatus,
        notes: data.notes ?? existing.notes,
        service_id: Number(data.service_id || existing.service_id)
      });

      if (!updated) {
        throw new AppError('Não foi possível atualizar o agendamento.', 400);
      }

      return await appointmentRepository.findById(id);
    } catch (error) {
      if (error.code === '23505') {
        throw new AppError(
          'Já existe um agendamento para esse serviço nesse horário.',
          400
        );
      }
      throw error;
    }
  }

  async remove(id, currentUser) {
    const existing = await appointmentRepository.findById(id);
    if (!existing) {
      throw new AppError('Agendamento não encontrado.', 404);
    }

    if (
      currentUser.role === 'client' &&
      Number(existing.client_id) !== Number(currentUser.id)
    ) {
      throw new AppError('Você não pode excluir este agendamento.', 403);
    }

    const deleted = await appointmentRepository.delete(id);
    if (!deleted) {
      throw new AppError('Não foi possível excluir o agendamento.', 400);
    }

    return { message: 'Agendamento excluído com sucesso.' };
  }
}

module.exports = new AppointmentService();