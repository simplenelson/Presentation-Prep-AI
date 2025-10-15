import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Presenter Prep AI Backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

router.get('/ping', (req, res) => {
  res.json({ message: 'pong' });
});

export default router;