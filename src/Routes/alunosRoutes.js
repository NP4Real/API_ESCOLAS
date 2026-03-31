const express = require('express');
const router = express.Router();
const alunoController = require('../Controllers/alunosControllers');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

router.get('/', alunoController.listarTodos);
router.get('/nome/:nome', alunoController.buscarPornome);


router.get('/:rm', alunoController.buscarPorRm);
router.post('/', alunoController.criar);
router.put('/:rm', alunoController.atualizar);
router.delete('/:rm', alunoController.deletar);

module.exports = router;