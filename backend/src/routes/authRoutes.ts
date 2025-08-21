import { Router } from 'express';
import { login, syncUser } from '../controllers/authController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/login', requireAuth, login);
router.post('/sync', syncUser);

export default router;
