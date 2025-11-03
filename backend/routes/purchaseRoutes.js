import { Router } from 'express';
import { authRequired } from '../middleware/authMiddleware.js';
import { simulatePurchase } from '../controllers/purchaseController.js';

const router = Router();

router.post('/', authRequired, simulatePurchase);

export default router;


