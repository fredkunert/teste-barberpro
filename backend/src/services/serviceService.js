const AppError = require('../utils/AppError');
const serviceRepository = require('../repositories/serviceRepository');

class ServiceService {
  async create(data, userId) {
    const { name, price, duration_minutes, description } = data;

    if (!name || !price || !duration_minutes || !description) {
      throw new AppError('Todos os campos do serviço são obrigatórios.', 400);
    }

    if (Number(price) <= 0) {
      throw new AppError('O preço deve ser maior que zero.', 400);
    }

    if (Number(duration_minutes) <= 0) {
      throw new AppError('A duração deve ser maior que zero.', 400);
    }

    return serviceRepository.create({
      name,
      price: Number(price),
      duration_minutes: Number(duration_minutes),
      description,
      created_by: userId
    });
  }

  async list(search) {
    return serviceRepository.findAll(search || '');
  }

  async update(id, data) {
    const existingService = await serviceRepository.findById(id);
    if (!existingService) {
      throw new AppError('Serviço não encontrado.', 404);
    }

    const { name, price, duration_minutes, description } = data;

    if (!name || !price || !duration_minutes || !description) {
      throw new AppError('Todos os campos do serviço são obrigatórios.', 400);
    }

    const updated = await serviceRepository.update(id, {
      name,
      price: Number(price),
      duration_minutes: Number(duration_minutes),
      description
    });

    if (!updated) {
      throw new AppError('Não foi possível atualizar o serviço.', 400);
    }

    return updated;
  }

  async remove(id) {
    const existingService = await serviceRepository.findById(id);
    if (!existingService) {
      throw new AppError('Serviço não encontrado.', 404);
    }

    const deleted = await serviceRepository.delete(id);
    if (!deleted) {
      throw new AppError('Não foi possível excluir o serviço.', 400);
    }

    return { message: 'Serviço excluído com sucesso.' };
  }
}

module.exports = new ServiceService();