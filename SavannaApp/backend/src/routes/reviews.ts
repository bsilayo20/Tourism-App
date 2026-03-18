import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

router.get('/listing/:listingId', async (req, res) => {
  const reviews = await prisma.review.findMany({
    where: { listingId: req.params.listingId },
    include: { user: { select: { name: true, avatarUrl: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(reviews);
});

router.post(
  '/',
  authenticate,
  requireRole('tourist', 'business', 'admin'),
  [body('listingId').isUUID(), body('rating').isInt({ min: 1, max: 5 }), body('comment').optional().isString()],
  async (req: AuthRequest, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { listingId, rating, comment } = req.body;

    const review = await prisma.review.upsert({
      where: { listingId_userId: { listingId, userId: req.user!.userId } },
      create: { listingId, userId: req.user!.userId, rating, comment },
      update: { rating, comment },
      include: { user: { select: { name: true, avatarUrl: true } } },
    });

    res.json(review);
  }
);

router.delete('/:id', authenticate, async (req: AuthRequest, res) => {
  const review = await prisma.review.findUnique({ where: { id: req.params.id } });
  if (!review) return res.status(404).json({ error: 'Review not found' });
  if (review.userId !== req.user!.userId) {
    return res.status(403).json({ error: 'Cannot delete another user review' });
  }
  await prisma.review.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

export const reviewsRouter = router;
