import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './db.js';
import authRoutes from './auth.routes.js';
import bookRoutes from './books.routes.js';
import reviewRoutes from './reviews.routes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || '*', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.get('/', (_, res) => res.send('📚 Books & Reviews API is running'));
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/reviews', reviewRoutes);

// Start server
const start = async () => {
  try {
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port, () =>
      console.log(`🚀 Server listening on http://localhost:${port}`)
    );
  } catch (e) {
    console.error('❌ Failed to start server', e);
    process.exit(1);
  }
};


start();
