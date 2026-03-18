import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

router.use(authenticate);

router.get('/', async (req: AuthRequest, res) => {
  const saved = await prisma.savedPlace.findMany({
    where: { userId: req.user!.userId },
    include: { listing: { include: { business: { select: { name: true } } } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(saved);
});

router.post('/', async (req: AuthRequest, res) => {
  const { listingId } = req.body;
  if (!listingId) return res.status(400).json({ error: 'listingId required' });

  const saved = await prisma.savedPlace.upsert({
    where: { userId_listingId: { userId: req.user!.userId, listingId } },
    create: { userId: req.user!.userId, listingId },
    update: {},
    include: { listing: true },
  });
  res.status(201).json(saved);
});

router.delete('/:listingId', async (req: AuthRequest, res) => {
  await prisma.savedPlace.deleteMany({
    where: { userId: req.user!.userId, listingId: req.params.listingId },
  });
  res.json({ success: true });
});

export const savedRouter = router;
