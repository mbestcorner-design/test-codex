import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../prisma.js';

const categorySchema = z.object({
  name: z.string(),
  slug: z.string(),
  parentId: z.string().nullable().optional(),
});

const brandSchema = z.object({
  name: z.string(),
  slug: z.string(),
});

const supplierSchema = z.object({
  name: z.string(),
  integrationType: z.enum(['API', 'CSV', 'XML', 'MANUAL']),
  apiUrl: z.string().url().optional(),
  configJson: z.record(z.any()).optional(),
});

export async function listCategories(req: Request, res: Response) {
  const categories = await prisma.category.findMany({ include: { children: true } });
  return res.json(categories);
}

export async function createCategory(req: Request, res: Response) {
  const parse = categorySchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });
  const category = await prisma.category.create({ data: parse.data });
  return res.status(201).json(category);
}

export async function listBrands(req: Request, res: Response) {
  const brands = await prisma.brand.findMany();
  return res.json(brands);
}

export async function createBrand(req: Request, res: Response) {
  const parse = brandSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });
  const brand = await prisma.brand.create({ data: parse.data });
  return res.status(201).json(brand);
}

export async function listSuppliers(req: Request, res: Response) {
  const suppliers = await prisma.supplier.findMany();
  return res.json(suppliers);
}

export async function createSupplier(req: Request, res: Response) {
  const parse = supplierSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });
  const supplier = await prisma.supplier.create({ data: parse.data });
  return res.status(201).json(supplier);
}
