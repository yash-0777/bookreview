import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    author: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: '', maxlength: 2000 },
    genre: { type: String, default: 'General', trim: true, maxlength: 60 },
    year: { type: Number, min: 0, max: 3000 },
    coverUrl: { type: String, default: '', trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

bookSchema.index({ title: 1, author: 1 });
bookSchema.index({ genre: 1 });

export default mongoose.model('Book', bookSchema);
