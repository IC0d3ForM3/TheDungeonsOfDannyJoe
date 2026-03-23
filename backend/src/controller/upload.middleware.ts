// Middleware for handling multipart/form-data (file uploads)
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Helper to create storage for images and sounds
function createStorage(folder) {
  return multer.diskStorage({
    destination: function (req, file, cb) {
      const dest = path.join(__dirname, '../../src/assets', folder);
      fs.mkdirSync(dest, { recursive: true });
      cb(null, dest);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, uniqueSuffix + '-' + file.originalname);
    }
  });
}

export const imageUpload = multer({ storage: createStorage('images/items') });
export const soundUpload = multer({ storage: createStorage('sounds/items') });
