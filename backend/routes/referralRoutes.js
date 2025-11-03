import { Router } from 'express';
import { authRequired } from '../middleware/authMiddleware.js';

const router = Router();

// Returns the authenticated user's referral link
router.get('/link', authRequired, (req, res) => {
  const base = process.env.APP_BASE_URL || 'http://localhost:5173';
  const code = req.user.referralCode;
  return res.json({ referralLink: `${base}/register?r=${code}` });
});

export default router;


