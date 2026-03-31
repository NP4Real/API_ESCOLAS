const turmaModel = require('../Models/turmasModels');

async function listarTodos(req, res) {
  try {
    const turmas = await turmaModel.listarTodos();
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar turmas', 
      erro: erro.message 
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const turma = await turmaModel.buscarPorId(id);
    
    if (turma) {
      res.status(200).json(turma);
    } else {
      res.status(404).json({ 
        mensagem: `Turma com ID ${id} não encontrada` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar turma',
      erro: erro.message 
    });
  }
}

async function criar(req, res) {
  try {
    const { nomet, qtdalu, cursoid } = req.body;
  
    if (!nomet || !qtdalu || !cursoid) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const novaturma = await turmaModel.criar({ 
      nomet, 
      qtdalu, 
      cursoid
    });
    
    res.status(201).json(novaturma);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar turma',
      erro: erro.message 
    });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomet, qtdalu, cursoid } = req.body;
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    if (!nomet || !qtdalu || !cursoid) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const turmaAtualizada = await turmaModel.atualizar(id, { 
      nomet, 
      qtdalu, 
      cursoid
    });
    
    if (turmaAtualizada) {
      res.status(200).json(turmaAtualizada);
    } else {
      res.status(404).json({ 
        mensagem: `Turma com ID ${id} não encontrada` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar turma',
      erro: erro.message 
    });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const deletado = await turmaModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `Turma com ID ${id} removida com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `Turma com ID ${id} não encontrada` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar turma',
      erro: erro.message 
    });
  }
}

async function buscarPornome(req, res) {
  try {
    const { nome } = req.params;
    const turmas = await turmaModel.buscarPornome(nome);
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar turmas por nome',
      erro: erro.message 
    });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPornome
};