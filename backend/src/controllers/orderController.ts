import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../prisma.js';
import { AuthRequest } from '../middleware/auth.js';

const orderItemSchema = z.object({ productId: z.string(), quantity: z.number().min(1) });
const orderSchema = z.object({
  items: z.array(orderItemSchema),
  paymentMethod: z.string(),
  shippingAddressId: z.string(),
  billingAddressId: z.string(),
});

export async function createOrder(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const parse = orderSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });

  const itemsData = parse.data.items;
  const products = await prisma.product.findMany({ where: { id: { in: itemsData.map((i) => i.productId) } } });

  const itemPayload = itemsData.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) throw new Error('Product not found');
    return {
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: product.sellPrice,
      totalPrice: product.sellPrice * item.quantity,
    };
  });

  const totalTtc = itemPayload.reduce((sum, item) => sum + item.totalPrice, 0);
  const totalHt = totalTtc / 1.2;

  const order = await prisma.order.create({
    data: {
      userId: req.user.id,
      paymentMethod: parse.data.paymentMethod,
      shippingAddressId: parse.data.shippingAddressId,
      billingAddressId: parse.data.billingAddressId,
      totalHt,
      totalTtc,
      items: { create: itemPayload },
    },
    include: { items: true },
  });

  return res.status(201).json(order);
}

export async function listOrders(req: AuthRequest, res: Response) {
  const filter: any = {};
  if (req.user?.role !== 'ADMIN' && req.user?.role !== 'MANAGER') {
    filter.userId = req.user?.id;
  }
  const orders = await prisma.order.findMany({ where: filter, include: { items: true } });
  return res.json(orders);
}

const statusSchema = z.object({ status: z.enum(['PENDING_PAYMENT', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED']) });

export async function updateOrderStatus(req: Request, res: Response) {
  const { id } = req.params;
  const parse = statusSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });
  const order = await prisma.order.update({ where: { id }, data: { status: parse.data.status } });
  return res.json(order);
}
