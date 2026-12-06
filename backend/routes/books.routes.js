import express from 'express';
import { getBooks, getGenres, getBookById, createBook } from '../controllers/books.controller.js';
import { auth } from '../middleware/auth.js';
import { asyncHandler, validateObjectId } from '../middleware/errorHandler.js';

const router = express.Router();

router.get('/', asyncHandler(getBooks));
router.get('/genres', asyncHandler(getGenres)); // must stay above '/:id'
router.get('/:id', validateObjectId('id'), asyncHandler(getBookById));
router.post('/', auth, asyncHandler(createBook));

export default router;
