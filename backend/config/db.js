import mongoose from 'mongoose';

// The connection is cached on `global` so serverless platforms (Vercel) reuse it between requests
const cache = global._mongooseCache || (global._mongooseCache = { conn: null, promise: null });

const connectDB = async () => {
  if (cache.conn) return cache.conn;
  if (!cache.promise) {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bookreviews';
    mongoose.set('strictQuery', true);
    cache.promise = mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  }
  try {
    cache.conn = await cache.promise;
  } catch (e) {
    cache.promise = null; // allow a retry on the next request
    throw e;
  }
  const c = cache.conn.connection;
  console.log(`MongoDB connected: ${c.host}/${c.name}`);
  return cache.conn;
};

export default connectDB;
