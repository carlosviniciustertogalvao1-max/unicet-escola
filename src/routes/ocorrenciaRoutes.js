const express = require('express');
const router = express.Router();
const OcorrenciaController = require('../controllers/OcorrenciaController');

// Definição das rotas e respetivos verbos HTTP
router.get('/', OcorrenciaController.listarTodos);
router.get('/:id', OcorrenciaController.listarPorId);
router.post('/', OcorrenciaController.salvar);
router.put('/:id', OcorrenciaController.editar);
router.delete('/:id', OcorrenciaController.deletar);

module.exports = router;