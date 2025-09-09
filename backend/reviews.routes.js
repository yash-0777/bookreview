import express from 'express';
const router = express.Router();

// Example review route
router.get('/', (req, res) => {
  res.json([{ id: 1, bookId: 1, review: 'Great book!' }]);
});

export default router;

import dotenv from 'dotenv';

dotenv.config();