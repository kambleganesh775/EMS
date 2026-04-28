import express from 'express';
import { getVoters, addVoter, updateVoter, deleteVoter } from '../controllers/voters.js';
import { authMiddleware } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authMiddleware, getVoters);
router.post('/', authMiddleware, addVoter);
router.put('/:id', authMiddleware, updateVoter);
router.delete('/:id', authMiddleware, deleteVoter);

export default router;
