import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../prisma.js';

const productSchema = z.object({
  sku: z.string(),
  name: z.string(),
  slug: z.string(),
  buyPrice: z.number(),
  sellPrice: z.number(),
  vat: z.number().default(0.2),
  stock: z.number().default(0),
  stockMin: z.number().default(0),
  categoryId: z.string().nullable().optional(),
  brandId: z.string().nullable().optional(),
  supplierId: z.string().nullable().optional(),
  shortDesc: z.string().optional(),
  longDesc: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).default('ACTIVE'),
});

export async function listProducts(req: Request, res: Response) {
  const products = await prisma.product.findMany({ include: { images: true, brand: true, category: true } });
  return res.json(products);
}

export async function getProduct(req: Request, res: Response) {
  const { id } = req.params;
  const product = await prisma.product.findUnique({ where: { id }, include: { images: true, brand: true, category: true } });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  return res.json(product);
}

export async function createProduct(req: Request, res: Response) {
  const parse = productSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });
  const product = await prisma.product.create({ data: parse.data });
  return res.status(201).json(product);
}

export async function updateProduct(req: Request, res: Response) {
  const { id } = req.params;
  const parse = productSchema.partial().safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });
  const product = await prisma.product.update({ where: { id }, data: parse.data });
  return res.json(product);
}

export async function deleteProduct(req: Request, res: Response) {
  const { id } = req.params;
  await prisma.product.delete({ where: { id } });
  return res.status(204).send();
}
