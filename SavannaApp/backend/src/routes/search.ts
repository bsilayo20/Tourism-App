import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Search listings with filters
// Supports: location, price range, category, rating, amenities
router.get('/', async (req, res) => {
  const {
    q,
    category,
    country,
    city,
    region,
    minPrice,
    maxPrice,
    minRating,
    amenities,
    limit = 20,
    offset = 0,
  } = req.query;

  const where: Record<string, unknown> = {};

  if (category) where.category = category;
  if (country) where.country = country;
  if (city) where.city = { contains: String(city), mode: 'insensitive' };
  if (region) where.region = { contains: String(region), mode: 'insensitive' };

  if (minPrice) where.priceMax = { gte: Number(minPrice) };
  if (maxPrice) where.priceMin = { lte: Number(maxPrice) };
  if (minRating) where.rating = { gte: Number(minRating) };

  if (amenities) {
    const amenityList = String(amenities).split(',').map((a) => a.trim().toLowerCase());
    where.amenities = { hasSome: amenityList };
  }

  if (q) {
    where.OR = [
      { title: { contains: String(q), mode: 'insensitive' } },
      { description: { contains: String(q), mode: 'insensitive' } },
      { city: { contains: String(q), mode: 'insensitive' } },
      { region: { contains: String(q), mode: 'insensitive' } },
      { address: { contains: String(q), mode: 'insensitive' } },
    ];
  }

  const listings = await prisma.listing.findMany({
    where,
    include: { business: { select: { name: true } } },
    orderBy: [{ promoted: 'desc' }, { featured: 'desc' }, { rating: 'desc' }],
    take: Number(limit),
    skip: Number(offset),
  });

  res.json(listings);
});

// Natural language search placeholder - integrate with OpenAI/other AI in production
router.get('/nl', async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ error: 'Query required' });

  // Parse common patterns for MVP (extend with AI in production)
  const q = String(query).toLowerCase();
  let category: string | undefined;
  if (q.includes('hotel') || q.includes('accommodation') || q.includes('resort')) category = 'accommodation';
  else if (q.includes('restaurant') || q.includes('food')) category = 'restaurants';
  else if (q.includes('transport') || q.includes('car') || q.includes('transfer')) category = 'transport';
  else if (q.includes('safari') || q.includes('tour')) category = 'tour_packages';

  const cityMatch = q.match(/\b(arusha|moshi|nairobi|kampala|kigali|dar\s*es\s*salaam)\b/i);
  const priceMatch = q.match(/\$\s*(\d+)/);

  const where: Record<string, unknown> = {};
  if (category) where.category = category;
  if (cityMatch) where.city = { contains: cityMatch[1], mode: 'insensitive' };
  if (priceMatch) where.priceMax = { lte: Number(priceMatch[1]) };

  const listings = await prisma.listing.findMany({
    where: Object.keys(where).length ? where : undefined,
    include: { business: { select: { name: true } } },
    take: 20,
  });

  res.json({ query, listings });
});

export const searchRouter = router;
