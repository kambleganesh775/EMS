import express from 'express';
import { getCandidates, addCandidate, updateCandidate, deleteCandidate } from '../controllers/candidates.js';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authMiddleware, getCandidates);
router.post('/', authMiddleware, adminMiddleware, addCandidate);
router.put('/:id', authMiddleware, adminMiddleware, updateCandidate);
router.delete('/:id', authMiddleware, adminMiddleware, deleteCandidate);

export default router;
