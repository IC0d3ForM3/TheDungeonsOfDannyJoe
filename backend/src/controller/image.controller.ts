import express from 'express';
import pool from '../db';

const router = express.Router();

// Add image or sound metadata
router.post('/add', async (req, res) => {
  try {
    const { userguid, name, type } = req.body;
    if (!userguid || !name || !type || (type !== 'image' && type !== 'sound')) {
      return res.status(400).json({ error: 'Missing or invalid userguid, name, or type' });
    }
    const result = await pool.query(
      'INSERT INTO images (userguid, name, type) VALUES ($1, $2, $3) RETURNING id, userguid, name, type, dateadded',
      [userguid, name, type]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ error: errorMsg });
  }
});

// Delete image metadata by id
router.delete('/delete', async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ error: 'Missing id' });
    }
    const result = await pool.query('DELETE FROM images WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Image not found' });
    }
    res.json({ id });
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ error: errorMsg });
  }
});

// Get all images and sounds for a userguid
router.get('/get/:userguid', async (req, res) => {
  try {
    const { userguid } = req.params;
    if (!userguid) {
      return res.status(400).json({ error: 'Missing userguid' });
    }
    const result = await pool.query('SELECT * FROM images WHERE userguid = $1 ORDER BY dateadded DESC', [userguid]);
    // Map imagestring to name for backward compatibility if needed
    const rows = result.rows.map(row => ({
      ...row,
      name: row.name || row.imagestring // prefer name, fallback to imagestring if needed
    }));
    res.json(rows);
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ error: errorMsg });
  }
});

export default router;
