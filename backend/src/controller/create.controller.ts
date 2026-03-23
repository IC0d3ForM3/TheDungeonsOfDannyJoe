import express from 'express';
import pool from '../db';
import { imageUpload, soundUpload } from './upload.middleware';
import multer from 'multer';
import path from 'path';

const router = express.Router();
const potionUpload = multer(); // for parsing non-file fields

// GET /api/create/potion - get all potions or by userguid
router.get('/potion', async (req, res) => {
  try {
    const { userguid } = req.query;
    let result;
    if (userguid) {
      result = await pool.query('SELECT * FROM potion WHERE userguid = $1', [userguid]);
    } else {
      result = await pool.query('SELECT * FROM potion');
    }
    res.json(result.rows);
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ error: errorMsg });
  }
});

// POST/PUT /api/potion - create or update a potion
// Upload image endpoint
router.post('/upload/image', imageUpload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }
  // Return just the filename (or relative path if needed)
  return res.json({ filename: req.file.filename });
});

// Upload sound endpoint
router.post('/upload/sound', soundUpload.single('sound'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No sound file uploaded' });
  }
  // Return just the filename (or relative path if needed)
  return res.json({ filename: req.file.filename });
});

// Save or update potion (JSON only)
router.post('/potion', async (req, res) => {
  try {
    const { id, name, description, type, range, effectTo, effectTime, effectNumber, value, userguid, image, sound } = req.body;
    let userGuid = userguid;
    // Type guard for req.user
    if (!userGuid && typeof (req as any).user === 'object' && (req as any).user?.guid) {
      userGuid = (req as any).user.guid;
    }
    const now = new Date();
    if (!name || !description || !type || !range || !effectTo || effectTime === undefined || effectNumber === undefined || !value || !userGuid) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    if (!id) {
      // CREATE
      const result = await pool.query(
        `INSERT INTO potion (name, description, type, range, effectTo, effectTime, effectNumber, value, image, sound, createdBy, createdDate, isActive, isPublic, userguid)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, false, false, $13)
         RETURNING id`,
        [name, description, type, range, effectTo, effectTime, effectNumber, value, image, sound, userGuid, now, userGuid]
      );
      return res.status(201).json({ id: result.rows[0].id, image, sound });
    } else {
      // UPDATE
      const result = await pool.query(
        `UPDATE potion SET name=$1, description=$2, type=$3, range=$4, effectTo=$5, effectTime=$6, effectNumber=$7, value=$8, image=$9, sound=$10, userguid=$11
         WHERE id=$12 RETURNING id`,
        [name, description, type, range, effectTo, effectTime, effectNumber, value, image, sound, userGuid, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Potion not found' });
      }
      return res.json({ id: result.rows[0].id, image, sound });
    }
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ error: errorMsg });
  }
});

export default router;
