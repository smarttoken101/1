import { Router } from 'express';
import { requestTokenAnalysis } from '../controllers/analysisController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/:tokenSymbol', requireAuth, requestTokenAnalysis);

export default router;
