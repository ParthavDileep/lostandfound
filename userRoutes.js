import express from 'express';
import db from '../config/db.js';
import bcrypt from 'bcrypt';

const router = express.Router();

// simple register (no JWT to keep demo minimal)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, email, hash, 'user'], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'User registered', id: result.insertId });
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// simple login (returns user id only for demo)
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length) return res.status(400).json({ error: 'User not found' });
    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });
    res.json({ message: 'Logged in', user: { id: user.user_id, name: user.name, email: user.email, role: user.role } });
  });
});

export default router;
