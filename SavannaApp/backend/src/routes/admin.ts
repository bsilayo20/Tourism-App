import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

router.use(authenticate);
router.use(requireRole('admin'));

router.get('/listings', async (_, res) => {
  const listings = await prisma.listing.findMany({
    include: { business: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(listings);
});

router.post('/listings', async (req: AuthRequest, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const {
    businessId,
    title,
    description,
    category,
    images = [],
    priceMin,
    priceMax,
    priceDisplay,
    latitude,
    longitude,
    address,
    amenities = [],
    contactPhone,
    contactWhatsApp,
    contactEmail,
    country,
    region,
    city,
    featured = false,
    promoted = false,
  } = req.body;

  const listing = await prisma.listing.create({
    data: {
      businessId,
      title,
      description,
      category,
      images,
      priceMin,
      priceMax,
      priceDisplay,
      latitude,
      longitude,
      address,
      amenities,
      contactPhone,
      contactWhatsApp,
      contactEmail,
      country,
      region,
      city,
      featured,
      promoted,
    },
  });
  res.status(201).json(listing);
});

router.patch('/listings/:id', async (req, res) => {
  const listing = await prisma.listing.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json(listing);
});

router.delete('/listings/:id', async (req, res) => {
  await prisma.listing.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

router.get('/posts', async (_, res) => {
  const posts = await prisma.post.findMany({
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(posts);
});

router.delete('/posts/:id', async (req, res) => {
  await prisma.post.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

router.get('/promotions', async (_, res) => {
  const promotions = await prisma.promotion.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(promotions);
});

router.post('/promotions', async (req, res) => {
  const { imageUrl, title, linkUrl, listingId, startDate, endDate } = req.body;
  const promotion = await prisma.promotion.create({
    data: { imageUrl, title, linkUrl, listingId, startDate, endDate },
  });
  res.status(201).json(promotion);
});

export const adminRouter = router;
