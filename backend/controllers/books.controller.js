import mongoose from 'mongoose';
import Book from '../models/Book.js';
import Review from '../models/Review.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORTS = {
  newest: { createdAt: -1 },
  rating: { avgRating: -1, reviewCount: -1, createdAt: -1 },
  title: { title: 1 }
};

// Adds avgRating + reviewCount to each book using a $lookup on the reviews collection
const withRatingStages = () => [
  { $lookup: { from: Review.collection.name, localField: '_id', foreignField: 'bookId', as: 'reviews' } },
  {
    $addFields: {
      reviewCount: { $size: '$reviews' },
      avgRating: {
        $cond: [{ $gt: [{ $size: '$reviews' }, 0] }, { $round: [{ $avg: '$reviews.rating' }, 1] }, null]
      }
    }
  },
  { $project: { reviews: 0 } }
];

// GET /api/books?search=&genre=&sort=newest|rating|title&page=&limit=
export const getBooks = async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 12, 1), 50);
  const sort = SORTS[req.query.sort] || SORTS.newest;

  const match = {};
  const search = String(req.query.search || '').trim();
  if (search) {
    const rx = new RegExp(escapeRegex(search), 'i');
    match.$or = [{ title: rx }, { author: rx }];
  }
  const genre = String(req.query.genre || '').trim();
  if (genre) match.genre = genre;

  const [total, books] = await Promise.all([
    Book.countDocuments(match),
    Book.aggregate([
      { $match: match },
      ...withRatingStages(),
      { $sort: sort },
      { $skip: (page - 1) * limit },
      { $limit: limit }
    ])
  ]);

  res.json({ books, page, pages: Math.max(Math.ceil(total / limit), 1), total });
};

// GET /api/books/genres
export const getGenres = async (req, res) => {
  const genres = await Book.distinct('genre');
  res.json(genres.filter(Boolean).sort());
};

// GET /api/books/:id  (book + rating summary + reviews)
export const getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const reviews = await Review.find({ bookId: book._id })
    .populate('userId', 'name')
    .sort({ createdAt: -1 });

  const avgRating = reviews.length
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
    : null;

  res.json({ ...book.toObject(), avgRating, reviewCount: reviews.length, reviews });
};

// POST /api/books (logged-in users can add books)
export const createBook = async (req, res) => {
  const { title, author, description, genre, year, coverUrl } = req.body;
  if (!title || !author) return res.status(400).json({ message: 'Title and author are required' });

  const book = await Book.create({
    title,
    author,
    description,
    genre: genre || undefined,
    year: year ? Number(year) : undefined,
    coverUrl,
    createdBy: new mongoose.Types.ObjectId(req.user.id)
  });
  res.status(201).json(book);
};
