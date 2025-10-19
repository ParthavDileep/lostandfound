import express from 'express';
import db from '../config/db.js';
const router = express.Router();

router.post('/report', (req, res) => {
  const { user_id, item_name, description, found_date, location } = req.body;
  const sql = 'INSERT INTO found_items (user_id, item_name, description, found_date, location, status) VALUES (?, ?, ?, ?, ?, "unclaimed")';
  db.query(sql, [user_id, item_name, description, found_date, location], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Found item reported', id: result.insertId });
  });
});

router.get('/all', (req, res) => {
  db.query('SELECT * FROM found_items', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

export default router;
