const express = require('express');
const router = express.Router();
const FrequenciaRoutes = require('../controllers/FrequenciaRoutes');

// Definição das rotas e respetivos verbos HTTP
router.get('/', FrequenciaRoutes.listarTodos);
router.get('/:id', FrequenciaRoutes.listarPorId);
router.post('/', FrequenciaRoutes.salvar);
router.put('/:id', FrequenciaRoutes.editar);
router.delete('/:id', FrequenciaRoutes.deletar);

module.exports = router;