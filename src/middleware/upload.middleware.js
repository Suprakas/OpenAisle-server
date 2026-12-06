import multer from 'multer';
import { AppError } from '../utils/AppError.js';

export const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Files are kept in memory (not written to disk) until the storage service decides where they go.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_BYTES, files: 1 },
  fileFilter(req, file, callback) {
    if (!ALLOWED_TYPES.includes(file.mimetype)) {
      return callback(new AppError(400, 'Upload a JPG, PNG or WebP image'));
    }
    return callback(null, true);
  },
});

// The browser-reported type can be faked, so we also check the first bytes of the file.
const SIGNATURES = {
  'image/jpeg': (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  'image/png': (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  'image/webp': (b) => b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP',
};

const checkFile = (req, res, next) => {
  if (!req.file) throw new AppError(400, 'Choose an image to upload');
  const looksRight = SIGNATURES[req.file.mimetype]?.(req.file.buffer);
  if (!looksRight) throw new AppError(400, 'That file is not a valid image');
  next();
};

// Usage: router.post('/', ...imageUpload('image'), handler)
export const imageUpload = (fieldName) => [upload.single(fieldName), checkFile];
