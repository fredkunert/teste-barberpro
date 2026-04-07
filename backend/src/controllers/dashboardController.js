const dashboardService = require('../services/dashboardService');

class DashboardController {
  async summary(req, res, next) {
    try {
      const result = await dashboardService.getSummary(req.user);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new DashboardController();