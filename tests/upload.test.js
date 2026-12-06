import { describe, expect, it } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../src/app.js';

const token = (role) => jwt.sign({ sub: '64b000000000000000000001', role, name: 'Test' }, 'test-secret');

// Smallest valid PNG (1×1 pixel)
const png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGBgAAAABQABpfZFQAAAAABJRU5ErkJggg==',
  'base64',
);

const upload = (role, file, name = 'photo.png', contentType = 'image/png') => {
  const req = request(app).post('/api/uploads/product-image');
  if (role) req.set('Authorization', `Bearer ${token(role)}`);
  return file ? req.attach('image', file, { filename: name, contentType }) : req;
};

describe('POST /api/uploads/product-image', () => {
  it('needs a login', async () => {
    expect((await upload(null, png)).status).toBe(401);
  });

  it('is admin only', async () => {
    expect((await upload('user', png)).status).toBe(403);
  });

  it('rejects a request without a file', async () => {
    const res = await upload('admin');
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Choose an image/);
  });

  it('rejects files that are not images, even if they claim to be', async () => {
    const fake = Buffer.from('<script>alert(1)</script>');
    expect((await upload('admin', fake, 'x.txt', 'text/plain')).status).toBe(400);
    const disguised = await upload('admin', fake, 'x.png', 'image/png');
    expect(disguised.status).toBe(400);
    expect(disguised.body.message).toMatch(/not a valid image/);
  });

  it('rejects images over 2 MB', async () => {
    const big = Buffer.concat([png, Buffer.alloc(2 * 1024 * 1024)]);
    const res = await upload('admin', big);
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/2 MB/);
  });

  it('saves a valid image and returns a URL that can be loaded', async () => {
    const res = await upload('admin', png);
    expect(res.status).toBe(201);
    expect(res.body.storage).toBe('local');
    expect(res.body.url).toMatch(/\/uploads\/[\w-]+\.png$/);

    const file = await request(app).get(new URL(res.body.url).pathname);
    expect(file.status).toBe(200);
    expect(file.headers['cross-origin-resource-policy']).toBe('cross-origin');
  });
});

describe('production safeguard', () => {
  it('refuses uploads in production when Cloudinary is not configured', async () => {
    const { env } = await import('../src/config/env.js');
    env.nodeEnv = 'production';
    try {
      const res = await upload('admin', png);
      expect(res.status).toBe(503);
      expect(res.body.message).toMatch(/Cloudinary/);
    } finally {
      env.nodeEnv = 'test';
    }
  });
});
