const pool = require('../config/database');

async function listarTodos() {
  const result = await pool.query('SELECT * FROM cursos ORDER BY idc');
  return result.rows;
}

async function buscarPorId(id) {
  const result = await pool.query('SELECT * FROM cursos WHERE idc = $1', [id]);
  return result.rows[0];
}

async function criar(dados) {
  const { nome, data_abertura, coordenador } = dados;
  
  const sql = `
    INSERT INTO cursos (nome, data_abertura, coordenador)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nome, data_abertura, coordenador]);
  return result.rows[0];
}

async function atualizar(id, dados) {
  const { nome, data_abertura, coordenador } = dados;
  
  const sql = `
    UPDATE cursos
    SET nome = $1, data_abertura = $2, coordenador = $3
    WHERE idc = $4
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nome, data_abertura, coordenador, id]);
  return result.rows[0] || null;
}

async function deletar(id) {
  const result = await pool.query('DELETE FROM cursos WHERE idc = $1', [id]);
  return result.rowCount > 0;
}

async function buscarPornome(nome) {
  const sql = 'SELECT * FROM cursos WHERE nome ILIKE $1';
  const result = await pool.query(sql, [`%${nome}%`]);
  return result.rows;
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPornome
};