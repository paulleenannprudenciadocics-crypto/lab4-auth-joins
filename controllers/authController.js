const db = require('../config/db');
const jwt = require('jsonwebtoken');

exports.login = (req, res) => {
  const { email, temp_password } = req.body;

  if (!email || !temp_password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  // Check user in database
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ message: err.message });

    if (results.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = results[0];

    // For testing with temp_password column
    if (user.temp_password !== temp_password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '1h' }
    );

    res.json({ token });
  });
};
