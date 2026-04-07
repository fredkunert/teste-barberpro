const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Listar agendamentos
router.get('/', authMiddleware, (req, res, next) => {
  appointmentController.list(req, res, next);
});

// Criar agendamento
router.post('/', authMiddleware, (req, res, next) => {
  appointmentController.create(req, res, next);
});

// Atualizar agendamento
router.put('/:id', authMiddleware, (req, res, next) => {
  appointmentController.update(req, res, next);
});

// Excluir agendamento
router.delete('/:id', authMiddleware, (req, res, next) => {
  appointmentController.remove(req, res, next);
});

module.exports = router;