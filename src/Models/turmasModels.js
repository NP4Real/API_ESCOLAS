const pool = require('../config/database');

async function listarTodos() {
  const result = await pool.query('SELECT * FROM turmas ORDER BY id');
  return result.rows;
}

async function buscarPorId(id) {
  const result = await pool.query('SELECT * FROM turmas WHERE id = $1', [id]);
  return result.rows[0];
}

async function criar(dados) {
  const { nomet, qtdalu, cursoid } = dados;
  
  const sql = `
    INSERT INTO turmas (nomet, qtdalu, cursoid)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nomet, qtdalu, cursoid]);
  return result.rows[0];
}

async function atualizar(id, dados) {
  const { nomet, qtdalu, cursoid } = dados;
  
  const sql = `
    UPDATE turmas
    SET nomet = $1, qtdalu = $2, cursoid = $3
    WHERE id = $4
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nomet, qtdalu, cursoid, id]);
  return result.rows[0] || null;
}

async function deletar(id) {
  const result = await pool.query('DELETE FROM turmas WHERE id = $1', [id]);
  return result.rowCount > 0;
}

async function buscarPornome(nome) {
  const sql = 'SELECT * FROM turmas WHERE nomet ILIKE $1';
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