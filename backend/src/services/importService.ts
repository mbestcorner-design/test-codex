import { prisma } from '../prisma.js';
import fs from 'fs/promises';

interface SupplierProductPayload {
  sku: string;
  name: string;
  buyPrice: number;
  vat: number;
  stock: number;
  description?: string;
  brand?: string;
  category?: string;
}

async function computeSellPrice(buyPrice: number, vat: number, supplierId?: string, categoryId?: string) {
  const rules = await prisma.priceRule.findMany({
    where: {
      active: true,
      OR: [
        { supplierId: supplierId ?? undefined },
        { categoryId: categoryId ?? undefined },
        { supplierId: null, categoryId: null },
      ],
    },
  });

  let price = buyPrice;
  for (const rule of rules) {
    if (rule.type === 'PERCENTAGE') price += (rule.value / 100) * buyPrice;
    if (rule.type === 'FIXED') price += rule.value;
  }

  return price * (1 + vat);
}

export async function importFromFile(filePath: string, supplierId: string) {
  const log = await prisma.importLog.create({ data: { supplierId, status: 'PENDING' } });
  const raw = await fs.readFile(filePath, 'utf-8');
  const products: SupplierProductPayload[] = JSON.parse(raw);
  let createdCount = 0;
  let updatedCount = 0;
  let errorCount = 0;

  for (const payload of products) {
    try {
      const brand = payload.brand
        ? await prisma.brand.upsert({
            where: { slug: payload.brand.toLowerCase() },
            update: {},
            create: { name: payload.brand, slug: payload.brand.toLowerCase() },
          })
        : null;

      const category = payload.category
        ? await prisma.category.upsert({
            where: { slug: payload.category.toLowerCase() },
            update: {},
            create: { name: payload.category, slug: payload.category.toLowerCase() },
          })
        : null;

      const existing = await prisma.product.findUnique({ where: { sku: payload.sku } });
      const sellPrice = await computeSellPrice(payload.buyPrice, payload.vat, supplierId, category?.id);

      if (existing) {
        await prisma.product.update({
          where: { sku: payload.sku },
          data: {
            name: payload.name,
            buyPrice: payload.buyPrice,
            sellPrice,
            vat: payload.vat,
            stock: payload.stock,
            longDesc: payload.description,
            brandId: brand?.id,
            categoryId: category?.id,
            supplierId,
          },
        });
        updatedCount += 1;
      } else {
        await prisma.product.create({
          data: {
            sku: payload.sku,
            name: payload.name,
            slug: payload.name.toLowerCase().replace(/\s+/g, '-'),
            buyPrice: payload.buyPrice,
            sellPrice,
            vat: payload.vat,
            stock: payload.stock,
            longDesc: payload.description,
            brandId: brand?.id,
            categoryId: category?.id,
            supplierId,
          },
        });
        createdCount += 1;
      }
    } catch (error: any) {
      errorCount += 1;
      console.error('Import error', error.message);
    }
  }

  const finished = await prisma.importLog.update({
    where: { id: log.id },
    data: {
      status: errorCount === 0 ? 'SUCCESS' : 'FAILED',
      createdCount,
      updatedCount,
      errorCount,
      endedAt: new Date(),
    },
  });

  return finished;
}
