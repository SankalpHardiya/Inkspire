import { Router } from 'express';
import {
  createQuote,
  getAllQuotes,
  getMyQuotes,
  updateQuote,
  deleteQuote,
  toggleLike,
  getUserStats,
} from '../controllers/quoteController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

router.post('/', authMiddleware, createQuote);
router.get('/', getAllQuotes);
router.get('/my-quotes', authMiddleware, getMyQuotes);
router.get('/stats', authMiddleware, getUserStats);
router.put('/:id', authMiddleware, updateQuote);
router.delete('/:id', authMiddleware, deleteQuote);
router.post('/:id/like', authMiddleware, toggleLike);

export default router;
