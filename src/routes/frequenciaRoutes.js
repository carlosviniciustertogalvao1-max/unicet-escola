const express = require('express');
const router = express.Router();
const FrequenciaController = require('../controllers/FrequenciaController');

// Definição das rotas e respetivos verbos HTTP
router.get('/', FrequenciaController.listarTodos);
router.get('/:id', FrequenciaController.listarPorId);
router.post('/', FrequenciaController.salvar);
router.put('/:id', FrequenciaController.editar);
router.delete('/:id', FrequenciaController.deletar);

module.exports = router;