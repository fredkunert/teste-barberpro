const express = require('express');
const serviceController = require('../controllers/serviceController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Listar serviços
router.get('/', authMiddleware, (req, res, next) => {
  serviceController.list(req, res, next);
});

// Criar serviço - somente admin
router.post('/', authMiddleware, roleMiddleware('admin'), (req, res, next) => {
  serviceController.create(req, res, next);
});

// Atualizar serviço - somente admin
router.put('/:id', authMiddleware, roleMiddleware('admin'), (req, res, next) => {
  serviceController.update(req, res, next);
});

// Excluir serviço - somente admin
router.delete('/:id', authMiddleware, roleMiddleware('admin'), (req, res, next) => {
  serviceController.remove(req, res, next);
});

module.exports = router;