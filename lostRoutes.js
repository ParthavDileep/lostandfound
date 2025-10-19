import express from 'express';
import db from '../config/db.js';
const router = express.Router();

router.post('/report', (req, res) => {
  const { user_id, item_name, description, lost_date, location } = req.body;
  const sql = 'INSERT INTO lost_items (user_id, item_name, description, lost_date, location, status) VALUES (?, ?, ?, ?, ?, "unclaimed")';
  db.query(sql, [user_id, item_name, description, lost_date, location], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Lost item reported', id: result.insertId });
  });
});

router.get('/search', (req, res) => {
  const { q } = req.query;
  const like = `%${q || ''}%`;
  const sql = 'SELECT * FROM lost_items WHERE item_name LIKE ? OR location LIKE ? OR description LIKE ?';
  db.query(sql, [like, like, like], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

export default router;
