import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import bookRoutes from './routes/books.routes.js';
import reviewRoutes from './routes/reviews.routes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

// The Express app, shared by the local server (server.js) and Vercel (api/index.js)
const app = express();
app.set('trust proxy', 1); // behind Vercel/Render proxies, so rate limiting sees the real client IP

const origins = (process.env.CLIENT_URL || 'http://localhost:3000').split(',').map((s) => s.trim());
app.use(helmet());
app.use(cors({ origin: origins, credentials: true }));
app.use(express.json({ limit: '100kb' }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

// Make sure the app is configured and connected to MongoDB before handling any route
app.use(async (req, res, next) => {
  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ message: 'Server is not configured: JWT_SECRET is missing' });
  }
  try {
    await connectDB();
    next();
  } catch (e) {
    console.error('Database connection failed:', e.message);
    res.status(503).json({ message: 'Database unavailable. Please try again shortly.' });
  }
});

// Slow down brute-force attempts on login/register
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.AUTH_RATE_LIMIT) || 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many attempts, please try again later' }
});

app.get('/', (_, res) => res.send('Books & Reviews API is running'));
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/reviews', reviewRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
