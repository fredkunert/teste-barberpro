const serviceService = require('../services/serviceService');

class ServiceController {
  async create(req, res, next) {
    try {
      const result = await serviceService.create(req.body, req.user.id);
      return res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const result = await serviceService.list(req.query.search);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const result = await serviceService.update(req.params.id, req.body);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async remove(req, res, next) {
    try {
      const result = await serviceService.remove(req.params.id);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ServiceController();