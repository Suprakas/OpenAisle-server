import dns from 'node:dns';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import app from './app.js';

// Some home/office networks can't resolve MongoDB Atlas "mongodb+srv" addresses.
// Set DNS_SERVERS=8.8.8.8,8.8.4.4 in .env only if you hit "querySrv ECONNREFUSED".
if (process.env.DNS_SERVERS) {
  dns.setServers(process.env.DNS_SERVERS.split(','));
}

try {
  await connectDB();
  app.listen(env.port, () => console.log(`API running on port ${env.port}`));
} catch (error) {
  console.error('Failed to start server:', error.message);
  process.exit(1);
}
