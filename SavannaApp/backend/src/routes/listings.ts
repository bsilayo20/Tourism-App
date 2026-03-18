import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Public: get all listings with filters
router.get('/', async (req, res) => {
  const { category, country, city, featured, promoted, limit = 20, offset = 0 } = req.query;

  const where: Record<string, unknown> = {};
  if (category) where.category = category;
  if (country) where.country = country;
  if (city) where.city = city;
  if (featured === 'true') where.featured = true;
  if (promoted === 'true') where.promoted = true;

  const listings = await prisma.listing.findMany({
    where,
    include: { business: { select: { name: true } } },
    orderBy: [{ featured: 'desc' }, { rating: 'desc' }],
    take: Number(limit),
    skip: Number(offset),
  });

  res.json(listings);
});

// Public: get single listing
router.get('/:id', async (req, res) => {
  const listing = await prisma.listing.findUnique({
    where: { id: req.params.id },
    include: {
      business: { select: { name: true } },
      reviews: { include: { user: { select: { name: true, avatarUrl: true } } } },
    },
  });

  if (!listing) return res.status(404).json({ error: 'Listing not found' });
  res.json(listing);
});

export const listingsRouter = router;
