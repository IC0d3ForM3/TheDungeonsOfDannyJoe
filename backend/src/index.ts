
import express from 'express';
import cors from 'cors';
import pool from './db';

const app = express();
app.use(cors());
const port = process.env.PORT || 3000;

// PostgreSQL connection pool is now imported from db.ts


app.use(express.json());


import generalController from './controller/general.controller.js';
app.use('/api', generalController);

import createController from './controller/create.controller';
app.use('/api/create', createController);

import imageController from './controller/image.controller';
app.use('/api/image', imageController);

app.get('/', (req, res) => {
  res.send('TDOFJ backend is running!');
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
