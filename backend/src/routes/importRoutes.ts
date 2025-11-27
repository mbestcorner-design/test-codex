import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { triggerImport } from '../controllers/importController.js';

const router = Router();

router.post('/', authenticate(['ADMIN', 'MANAGER']), triggerImport);

export default router;
