import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { createBrand, createCategory, createSupplier, listBrands, listCategories, listSuppliers } from '../controllers/catalogController.js';

const router = Router();

router.get('/categories', listCategories);
router.post('/categories', authenticate(['ADMIN', 'MANAGER']), createCategory);
router.get('/brands', listBrands);
router.post('/brands', authenticate(['ADMIN', 'MANAGER']), createBrand);
router.get('/suppliers', authenticate(['ADMIN', 'MANAGER']), listSuppliers);
router.post('/suppliers', authenticate(['ADMIN', 'MANAGER']), createSupplier);

export default router;
