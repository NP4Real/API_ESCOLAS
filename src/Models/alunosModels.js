const pool = require('../config/database');

async function listarTodos() {
  const result = await pool.query('SELECT * FROM alunos ORDER BY rm');
  return result.rows;
}

async function buscarPorRm(rm) {
  const result = await pool.query('SELECT * FROM alunos WHERE rm = $1', [rm]);
  return result.rows[0];
}

async function criar(dados) {
  const { nome, email, telefone, rg, turma } = dados;
  
  const sql = `
    INSERT INTO alunos (nome, email, telefone, rg, turma)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nome, email, telefone, rg, turma]);
  return result.rows[0];
}

async function atualizar(rm, dados) {
  const { nome, email, telefone, rg, turma } = dados;
  
  const sql = `
    UPDATE alunos
    SET nome = $1, email = $2, telefone = $3, rg = $4, turma = $5
    WHERE rm = $6
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nome, email, telefone, rg, turma, rm]);
  return result.rows[0] || null;
}

async function deletar(rm) {
  const result = await pool.query('DELETE FROM alunos WHERE rm = $1', [rm]);
  return result.rowCount > 0;
}

async function buscarPornome(nome) {
  const sql = 'SELECT * FROM alunos WHERE nome ILIKE $1';
  const result = await pool.query(sql, [`%${nome}%`]);
  return result.rows;
}

module.exports = {
  listarTodos,
  buscarPorRm,
  criar,
  atualizar,
  deletar,
  buscarPornome
};