import mongoose from 'mongoose';


const reviewSchema = new mongoose.Schema(
{
bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
rating: { type: Number, min: 1, max: 5, required: true },
comment: { type: String, default: '' }
},
{ timestamps: true }
);


reviewSchema.index({ bookId: 1, userId: 1 }, { unique: true }); // one review per user per book


export default mongoose.model('Review', reviewSchema);