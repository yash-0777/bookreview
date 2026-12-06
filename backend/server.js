// Local / traditional server (npm start, npm run dev). On Vercel, api/index.js is used instead.
import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/db.js';

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set. Copy .env.example to .env and set it.');
  process.exit(1);
}

const start = async () => {
  try {
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
  } catch (e) {
    console.error('Failed to start server:', e.message);
    process.exit(1);
  }
};

start();
