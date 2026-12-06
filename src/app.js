import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env, useCloudinary } from './config/env.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import orderRoutes from './routes/order.routes.js';
import userRoutes from './routes/user.routes.js';
import promoRoutes from './routes/promo.routes.js';
import uploadRoutes from './routes/upload.routes.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';

const app = express();

// Render (and most hosts) sit behind a proxy: trust it so req.protocol is https
// and the rate limiter sees the real client IP.
app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    // Only our own frontends may call the API from a browser
    origin(origin, callback) {
      if (!origin || env.clientOrigins.includes(origin)) return callback(null, true);
      return callback(null, false);
    },
  }),
);
app.use(express.json({ limit: '100kb' }));

// Locally stored uploads (development only). The frontend runs on another origin,
// so this route must allow cross-origin image loading (helmet blocks it by default).
if (!useCloudinary) {
  app.use(
    '/uploads',
    express.static(env.uploadDir, {
      maxAge: '7d',
      setHeaders: (res) => res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin'),
    }),
  );
}

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/promos', promoRoutes);
app.use('/api/uploads', uploadRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
