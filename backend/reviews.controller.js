import Book from '../models/Book.js';
import Review from '../models/Review.js';




export const getBooks = async (req, res) => {
try {
// include average rating via aggregation
const booksWithAvg = await Book.aggregate([
{ $lookup: { from: 'reviews', localField: '_id', foreignField: 'bookId', as: 'reviews' } },
{ $addFields: { avgRating: { $cond: [{ $gt: [{ $size: '$reviews' }, 0] }, { $avg: '$reviews.rating' }, null] } } },
{ $project: { reviews: 0 } },
{ $sort: { createdAt: -1 } }
]);
res.json(booksWithAvg);
} catch (e) {
res.status(500).json({ message: 'Server error', error: e.message });
}
};




export const getBookById = async (req, res) => {
try {
const { id } = req.params;
const book = await Book.findById(id);
if (!book) return res.status(404).json({ message: 'Book not found' });
const reviews = await Review.find({ bookId: id }).populate('userId', 'name');
const avgRating = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : null;
res.json({ ...book.toObject(), avgRating, reviews });
} catch (e) {
res.status(500).json({ message: 'Server error', error: e.message });
}
};