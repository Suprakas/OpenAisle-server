import os from 'node:os';
import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    env: {
      NODE_ENV: 'test',
      JWT_SECRET: 'test-secret',
      UPLOAD_DIR: path.join(os.tmpdir(), 'openaisle-test-uploads'),
      // Blank on purpose: dotenv never overrides a variable that is already set,
      // so tests ignore the real Cloudinary keys in .env and never upload real files.
      // (storage.test.js turns Cloudinary on with a mock when it needs it.)
      CLOUDINARY_CLOUD_NAME: '',
      CLOUDINARY_API_KEY: '',
      CLOUDINARY_API_SECRET: '',
    },
  },
});
