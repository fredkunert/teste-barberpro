const appointmentService = require('../services/appointmentService');

class AppointmentController {
  async create(req, res, next) {
    try {
      const result = await appointmentService.create(req.body, req.user);
      return res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const result = await appointmentService.list(req.query, req.user);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const result = await appointmentService.update(req.params.id, req.body, req.user);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async remove(req, res, next) {
    try {
      const result = await appointmentService.remove(req.params.id, req.user);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AppointmentController();