import express from 'express';
import db from '../config/db.js';
const router = express.Router();

router.post('/submit', (req, res) => {
  const { user_id, item_type, item_ref_id, proof } = req.body;
  const item_id = item_ref_id;
  const sql = 'INSERT INTO claims (user_id, item_type, item_id, proof, status) VALUES (?, ?, ?, ?, "pending")';
  db.query(sql, [user_id, item_type, item_id, proof], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Claim submitted', id: result.insertId });
  });
});

router.get('/pending', (req, res) => {
  db.query('SELECT * FROM claims WHERE status="pending"', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

router.post('/decide', (req, res) => {
  const { claim_id, decision } = req.body; // decision = 'approved'|'rejected'
  const sql = 'UPDATE claims SET status = ? WHERE claim_id = ?';
  db.query(sql, [decision, claim_id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Claim updated' });
  });
});

export default router;
