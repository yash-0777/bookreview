import express from 'express';
const router = express.Router();

// Example auth route
router.post('/login', (req, res) => {
  res.json({ message: 'Login endpoint (to be implemented)' });
});

router.post('/register', (req, res) => {
  res.json({ message: 'Register endpoint (to be implemented)' });
});

export default router;
import dotenv from 'dotenv';

dotenv.config();