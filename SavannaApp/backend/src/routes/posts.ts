import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  const { limit = 20, offset = 0 } = req.query;
  const posts = await prisma.post.findMany({
    where: { visibleTo: 'public' },
    include: {
      user: {
        select: { id: true, name: true, avatarUrl: true, verifiedInfluencer: true },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: Number(limit),
    skip: Number(offset),
  });
  res.json(posts);
});

router.post(
  '/',
  authenticate,
  [body('content').trim().notEmpty(), body('images').optional().isArray(), body('location').optional().isString()],
  async (req: AuthRequest, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { content, images = [], location, tags = [], visibleTo = 'public' } = req.body;

    const post = await prisma.post.create({
      data: {
        userId: req.user!.userId,
        content,
        images,
        location,
        tags,
        visibleTo,
      },
      include: { user: { select: { name: true, avatarUrl: true, verifiedInfluencer: true } } },
    });

    res.status(201).json(post);
  }
);

router.get('/user/:userId', async (req, res) => {
  const posts = await prisma.post.findMany({
    where: { userId: req.params.userId, visibleTo: 'public' },
    include: { user: { select: { name: true, avatarUrl: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(posts);
});

export const postsRouter = router;
