
import express from 'express';
import pool from '../db.ts';
import { imageUpload, soundUpload } from './upload.middleware.ts';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
const router = express.Router();
// POST /api/potions - create a new potion with image and sound upload
const potionUpload = multer(); // for parsing non-file fields
router.post('/potions', imageUpload.single('image'), soundUpload.single('sound'), potionUpload.none(), async (req, res) => {
  try {
    const { name, description, type, range, effectTo, value } = req.body;
    if (!name || !description || !type || !range || !effectTo || !value) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    let imagePath = null;
    let soundPath = null;
    if (req.files && req.files['image'] && req.files['image'][0]) {
      imagePath = path.relative(path.join(__dirname, '../../src'), req.files['image'][0].path).replace(/\\/g, '/');
    } else if (req.file && req.file.fieldname === 'image') {
      imagePath = path.relative(path.join(__dirname, '../../src'), req.file.path).replace(/\\/g, '/');
    }
    if (req.files && req.files['sound'] && req.files['sound'][0]) {
      soundPath = path.relative(path.join(__dirname, '../../src'), req.files['sound'][0].path).replace(/\\/g, '/');
    } else if (req.file && req.file.fieldname === 'sound') {
      soundPath = path.relative(path.join(__dirname, '../../src'), req.file.path).replace(/\\/g, '/');
    }
    const result = await pool.query(
      `INSERT INTO potion (name, description, type, range, effectTo, value, image, sound, createdBy)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id`,
      [name, description, type, range, effectTo, value, imagePath, soundPath, req.user?.guid || null]
    );
    res.status(201).json({ id: result.rows[0].id, image: imagePath, sound: soundPath });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/login - authenticate user
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Missing credentials' });
  }
  try {
    // Get user by username
    const userResult = await pool.query(
      'SELECT id, guid, username, email, password FROM users WHERE username = $1',
      [username]
    );
    if (userResult.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    const user = userResult.rows[0];
    // NOTE: In production, use hashed passwords! Here, compare plain text for demo.
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    // Get permissions from permission table
    const permResult = await pool.query(
      'SELECT iscreator, isadmin, ismasteradmin, issupperadmin FROM permission WHERE userguid = $1',
      [user.guid]
    );
    console.log('permResult:', permResult.rows);
    let permissions = [];
    if (permResult.rows.length > 0) {
      const perm = permResult.rows[0];
      if (perm.isadmin) permissions.push('Admin');
      if (perm.ismasteradmin) permissions.push('Master Admin');
      if (perm.issupperadmin) permissions.push('SuperAdmin');
      if (perm.iscreator) permissions.push('Creator');
    }
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      permissions: permissions
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// POST /api/users - create a new user
router.post('/users', async (req, res) => {
  const { firstName, lastName, username, email, password } = req.body;
  if (!firstName || !lastName || !username || !email || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    // Check if username or email already exists
    const checkResult = await pool.query(
      'SELECT username, email FROM users WHERE username = $1 OR email = $2',
      [username, email]
    );
    if (checkResult.rows.length > 0) {
      const existing = checkResult.rows[0];
      if (existing.username === username) {
        return res.status(409).json({ error: 'Username is already in use.' });
      }
      if (existing.email === email) {
        return res.status(409).json({ error: 'Email is already in use.' });
      }
    }
    // Insert new user
    const result = await pool.query(
      `INSERT INTO users (fname, lname, username, email, password, is_active, createddate)
       VALUES ($1, $2, $3, $4, $5, false, NOW())
       RETURNING id` ,
      [firstName, lastName, username, email, password]
    );
    res.status(201).json({ id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Pool is now imported from shared db.ts

// GET /api/version - returns the latest version info
router.get('/version', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT vs_number, last_published_date FROM version_info ORDER BY last_published_date DESC LIMIT 1'
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'No version info found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
