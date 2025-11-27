import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { createProduct, deleteProduct, getProduct, listProducts, updateProduct } from '../controllers/productController.js';

const router = Router();

router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', authenticate(['ADMIN', 'MANAGER']), createProduct);
router.put('/:id', authenticate(['ADMIN', 'MANAGER']), updateProduct);
router.delete('/:id', authenticate(['ADMIN']), deleteProduct);

export default router;
