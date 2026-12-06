import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // bcrypt hash, never returned unless explicitly selected
    password: { type: String, required: true, select: false }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
