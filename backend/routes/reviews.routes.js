import express from 'express';
import { createReview, updateReview, deleteReview, getMyReviews } from '../controllers/reviews.controller.js';
import { auth } from '../middleware/auth.js';
import { asyncHandler, validateObjectId } from '../middleware/errorHandler.js';

const router = express.Router();

router.get('/mine', auth, asyncHandler(getMyReviews)); // must stay above '/:id'
router.post('/', auth, asyncHandler(createReview));
router.put('/:id', auth, validateObjectId('id'), asyncHandler(updateReview));
router.delete('/:id', auth, validateObjectId('id'), asyncHandler(deleteReview));

export default router;
