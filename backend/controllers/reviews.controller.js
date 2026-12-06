import Book from '../models/Book.js';
import Review from '../models/Review.js';

const validRating = (r) => Number.isInteger(r) && r >= 1 && r <= 5;

// POST /api/reviews  { bookId, rating, comment }   (one review per user per book)
export const createReview = async (req, res) => {
  const { bookId, comment } = req.body;
  const rating = Number(req.body.rating);
  if (!bookId) return res.status(400).json({ message: 'bookId is required' });
  if (!validRating(rating)) return res.status(400).json({ message: 'Rating must be a whole number from 1 to 5' });

  const book = await Book.findById(bookId);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  if (await Review.findOne({ bookId, userId: req.user.id })) {
    return res.status(409).json({ message: 'You have already reviewed this book. Edit your review instead.' });
  }

  const review = await Review.create({ bookId, userId: req.user.id, rating, comment });
  await review.populate('userId', 'name');
  res.status(201).json(review);
};

// PUT /api/reviews/:id  (owner only)
export const updateReview = async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ message: 'Review not found' });
  if (String(review.userId) !== req.user.id) return res.status(403).json({ message: 'You can only edit your own review' });

  if (req.body.rating !== undefined) {
    const rating = Number(req.body.rating);
    if (!validRating(rating)) return res.status(400).json({ message: 'Rating must be a whole number from 1 to 5' });
    review.rating = rating;
  }
  if (req.body.comment !== undefined) review.comment = req.body.comment;

  await review.save();
  await review.populate('userId', 'name');
  res.json(review);
};

// DELETE /api/reviews/:id  (owner only)
export const deleteReview = async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ message: 'Review not found' });
  if (String(review.userId) !== req.user.id) return res.status(403).json({ message: 'You can only delete your own review' });

  await review.deleteOne();
  res.json({ message: 'Review deleted' });
};

// GET /api/reviews/mine
export const getMyReviews = async (req, res) => {
  const reviews = await Review.find({ userId: req.user.id }).populate('bookId', 'title author').sort({ createdAt: -1 });
  res.json(reviews);
};
