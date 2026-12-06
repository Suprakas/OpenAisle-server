import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { v2 as cloudinary } from 'cloudinary';
import { env, useCloudinary } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

const EXTENSIONS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

if (useCloudinary) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
}

// Production: Cloudinary.
// Upload time: shrink to max 1200 px and store as WebP (least storage).
// Delivery time: the saved URL has f_auto,q_auto, so each browser gets the best format
// (AVIF/WebP/JPEG) and quality. f_auto only works in the URL, because the format is
// chosen per browser when the image is requested, not when it is uploaded.
function uploadToCloudinary(file) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'openaisle/products',
        resource_type: 'image',
        format: 'webp',
        transformation: [{ width: 1200, height: 1200, crop: 'limit', quality: 'auto' }],
      },
      (error, result) => {
        if (error) return reject(error);
        return resolve(
          cloudinary.url(result.public_id, {
            secure: true,
            version: result.version, // a new upload gets a new URL, so browsers never show a stale image
            fetch_format: 'auto',
            quality: 'auto',
            urlAnalytics: false, // no SDK tracking parameter in the saved URL
          }),
        );
      },
    );
    stream.end(file.buffer);
  });
}

// Development: save into ./uploads and serve it from /uploads (see app.js).
// Not for production on Render: its disk is wiped on every deploy.
async function saveLocally(file, baseUrl) {
  const name = `${randomUUID()}.${EXTENSIONS[file.mimetype]}`; // random name: never trust the uploaded file name
  await mkdir(env.uploadDir, { recursive: true });
  await writeFile(path.join(env.uploadDir, name), file.buffer);
  return `${baseUrl}/uploads/${name}`;
}

export async function saveProductImage(file, baseUrl) {
  // Safeguard: in production, local files would be wiped on the next deploy.
  // Refuse clearly instead of saving images that will break later.
  if (!useCloudinary && env.nodeEnv === 'production') {
    throw new AppError(503, 'Image storage is not configured. Add the Cloudinary keys to the server environment');
  }
  const url = useCloudinary ? await uploadToCloudinary(file) : await saveLocally(file, baseUrl);
  return { url, storage: useCloudinary ? 'cloudinary' : 'local' };
}
