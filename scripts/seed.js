// Fills the database with demo products and two accounts.
//   npm run seed            → adds products only if the collection is empty
//   npm run seed -- --reset → deletes ALL users, products and orders first
import dns from 'node:dns';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { env } from '../src/config/env.js';
import { Product } from '../src/models/product.model.js';
import { User } from '../src/models/user.model.js';
import { Order } from '../src/models/order.model.js';
import { products } from './seed-data.js';

if (process.env.DNS_SERVERS) dns.setServers(process.env.DNS_SERVERS.split(','));

const reset = process.argv.includes('--reset');

const accounts = [
  {
    name: 'Store Admin',
    email: process.env.SEED_ADMIN_EMAIL || 'admin@openaisle.dev',
    password: process.env.SEED_ADMIN_PASSWORD || 'Admin@12345',
    role: 'admin',
  },
  {
    name: 'Demo Shopper',
    email: 'shopper@openaisle.dev',
    password: 'Shopper@12345',
    role: 'user',
  },
];

await mongoose.connect(env.mongoUri);
console.log('Connected');

if (reset) {
  await Promise.all([User.deleteMany({}), Product.deleteMany({}), Order.deleteMany({})]);
  console.log('Cleared users, products and orders');
}

if ((await Product.countDocuments()) === 0) {
  await Product.insertMany(products);
  console.log(`Inserted ${products.length} products`);
} else {
  console.log('Products already exist, skipped');
}

for (const account of accounts) {
  if (await User.exists({ email: account.email })) {
    console.log(`User ${account.email} exists, skipped`);
    continue;
  }
  const passwordHash = await bcrypt.hash(account.password, 10);
  await User.create({ name: account.name, email: account.email, role: account.role, passwordHash });
  console.log(`Created ${account.role}: ${account.email} / ${account.password}`);
}

await mongoose.disconnect();
console.log('Done');
