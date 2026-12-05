const express = require('express');
const router = express.Router();
const NotaController = require('../controllers/NotaController');

// Definição das rotas e respetivos verbos HTTP
router.get('/', NotaController.listarTodos);
router.get('/:id', NotaController.listarPorId);
router.post('/', NotaController.salvar);
router.put('/:id', NotaController.editar);
router.delete('/:id', NotaController.deletar);

module.exports = router;