// Route tests that stop before the database: auth, permissions and validation.
import { describe, expect, it } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../src/app.js';

const token = (role) => jwt.sign({ sub: '64b000000000000000000001', role, name: 'Test' }, 'test-secret');

describe('API guards', () => {
  it('health check works', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
  });

  it('unknown routes return a JSON 404', async () => {
    const res = await request(app).get('/api/nope');
    expect(res.status).toBe(404);
    expect(res.body.message).toMatch(/Route not found/);
  });

  it('creating a product needs a login (401)', async () => {
    const res = await request(app).post('/api/products').send({});
    expect(res.status).toBe(401);
  });

  it('a normal user cannot create products (403)', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${token('user')}`)
      .send({});
    expect(res.status).toBe(403);
  });

  it('an admin sending a bad product gets field errors (400)', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${token('admin')}`)
      .send({ title: 'X', price: 0, category: 'Toys' });
    expect(res.status).toBe(400);
    const fields = res.body.details.map((d) => d.field);
    expect(fields).toEqual(expect.arrayContaining(['title', 'brand', 'category', 'price', 'stock']));
  });

  it('rejects an expired or fake token', async () => {
    const res = await request(app).get('/api/auth/me').set('Authorization', 'Bearer not-a-token');
    expect(res.status).toBe(401);
  });

  it('validates the product list query', async () => {
    const res = await request(app).get('/api/products?limit=500');
    expect(res.status).toBe(400);
  });

  it('validates new orders before touching the database', async () => {
    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${token('user')}`)
      .send({ items: [], shippingAddress: { pincode: '123' }, paymentMethod: 'cash' });
    expect(res.status).toBe(400);
    const fields = res.body.details.map((d) => d.field);
    expect(fields).toEqual(expect.arrayContaining(['items', 'shippingAddress.pincode', 'paymentMethod']));
  });

  it('register rejects a weak password', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Asha', email: 'asha@example.com', password: 'short' });
    expect(res.status).toBe(400);
  });
});
