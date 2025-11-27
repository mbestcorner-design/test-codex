import { Request, Response } from 'express';
import { importFromFile } from '../services/importService.js';
import path from 'path';

export async function triggerImport(req: Request, res: Response) {
  const { supplierId } = req.body as { supplierId: string };
  if (!supplierId) return res.status(400).json({ message: 'supplierId is required' });

  const filePath = path.join(process.cwd(), 'data', 'supplier-sample.json');
  const log = await importFromFile(filePath, supplierId);
  return res.json({ message: 'Import finished', log });
}
