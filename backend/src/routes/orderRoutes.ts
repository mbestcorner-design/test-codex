import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { createOrder, listOrders, updateOrderStatus } from '../controllers/orderController.js';

const router = Router();

router.get('/', authenticate(), listOrders);
router.post('/', authenticate(), createOrder);
router.patch('/:id/status', authenticate(['ADMIN', 'MANAGER']), updateOrderStatus);

export default router;
