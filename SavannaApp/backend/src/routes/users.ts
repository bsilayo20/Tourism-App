import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

router.get('/me', authenticate, async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.userId },
    select: {
      id: true,
      email: true,
      name: true,
      avatarUrl: true,
      bio: true,
      role: true,
      country: true,
      profilePublic: true,
      verifiedInfluencer: true,
    },
  });
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

router.patch('/me', authenticate, async (req: AuthRequest, res) => {
  const { name, bio, profilePublic } = req.body;
  const user = await prisma.user.update({
    where: { id: req.user!.userId },
    data: { name, bio, profilePublic },
    select: { id: true, name: true, bio: true, profilePublic: true, avatarUrl: true },
  });
  res.json(user);
});

router.get('/:id', async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
    select: {
      id: true,
      name: true,
      avatarUrl: true,
      bio: true,
      verifiedInfluencer: true,
      profilePublic: true,
    },
  });
  if (!user) return res.status(404).json({ error: 'User not found' });
  if (!user.profilePublic) return res.status(403).json({ error: 'Profile is private' });
  res.json(user);
});

export const usersRouter = router;
