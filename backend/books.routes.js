import express from 'express';
const router = express.Router();

// Example book route
router.get('/', (req, res) => {
  res.json([{ id: 1, title: 'Sample Book', author: 'Unknown' }]);
});

export default router;

import dotenv from 'dotenv';

dotenv.config();