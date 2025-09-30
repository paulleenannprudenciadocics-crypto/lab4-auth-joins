const db = require('../config/db');

// CREATE
exports.createCourse = (req, res) => {
  const { code, title, units, name, email, course, year_level } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'name and email are required' });

  const sql = 'INSERT INTO course (code, title, units, name, email, course, year_level) VALUES (?, ?, ?, ?, ?, ?, ?)';
  db.query(sql, [code || null, title || null, units || null, name, email, course || null, year_level || null], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'email must be unique' });
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Course created', id: result.insertId });
  });
};

// READ ALL
exports.getCourses = (req, res) => {
  db.query('SELECT * FROM course', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

// READ BY ID
exports.getCourseById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM course WHERE id=?', [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) return res.status(404).json({ error: 'Course not found' });
    res.json(rows[0]);
  });
};

// UPDATE
exports.updateCourse = (req, res) => {
  const { id } = req.params;
  const { code, title, units, name, course, year_level } = req.body;

  const sql = 'UPDATE course SET code=?, title=?, units=?, name=?, course=?, year_level=? WHERE id=?';
  db.query(sql, [code || null, title || null, units || null, name, course || null, year_level || null, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Course not found' });
    res.json({ message: 'Course updated' });
  });
};

// DELETE
exports.deleteCourse = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM course WHERE id=?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Course not found' });
    res.json({ message: 'Course deleted' });
  });
};
