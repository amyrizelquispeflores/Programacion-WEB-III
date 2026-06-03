const pool = require('../db/connection');

exports.crearCategoria = async (req, res) => {
  const { nombre, descripcion } = req.body;
  if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });
  try {
    const [result] = await pool.query(
      'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)',
      [nombre, descripcion || null]
    );
    res.status(201).json({ id: result.insertId, nombre, descripcion });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerTodas = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM categorias');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerPorId = async (req, res) => {
  const { id } = req.params;
  try {
    const [categoria] = await pool.query('SELECT * FROM categorias WHERE id = ?', [id]);
    if (categoria.length === 0) return res.status(404).json({ error: 'Categoría no encontrada' });
    const [productos] = await pool.query('SELECT * FROM productos WHERE categoriaId = ?', [id]);
    res.json({ ...categoria[0], productos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizarCategoria = async (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion } = req.body;
  if (!nombre && !descripcion) {
    return res.status(400).json({ error: 'Debe enviar nombre o descripción para actualizar' });
  }
  try {
    let query = 'UPDATE categorias SET updatedAt = NOW()';
    const values = [];
    if (nombre) {
      query += ', nombre = ?';
      values.push(nombre);
    }
    if (descripcion) {
      query += ', descripcion = ?';
      values.push(descripcion);
    }
    query += ' WHERE id = ?';
    values.push(id);
    const [result] = await pool.query(query, values);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Categoría no encontrada' });
    res.json({ message: 'Categoría actualizada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminarCategoria = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM categorias WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Categoría no encontrada' });
    res.json({ message: 'Categoría y sus productos eliminados' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};