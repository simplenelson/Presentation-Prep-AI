import { Router } from 'express';

const router = Router();

// Auth routes placeholder
router.post('/register', (req, res) => {
  res.json({ message: 'Register endpoint - Coming soon' });
});

router.post('/login', (req, res) => {
  res.json({ message: 'Login endpoint - Coming soon' });
});

router.post('/logout', (req, res) => {
  res.json({ message: 'Logout endpoint - Coming soon' });
});

router.get('/me', (req, res) => {
  res.json({ message: 'User profile endpoint - Coming soon' });
});

export default router;