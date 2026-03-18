import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Home page data: featured stories, categories, trending, popular destinations
router.get('/', async (_, res) => {
  const [featuredStories, trendingListings, promotions] = await Promise.all([
    prisma.listing.findMany({
      where: { featured: true },
      include: { business: { select: { name: true } } },
      take: 10,
      orderBy: { rating: 'desc' },
    }),
    prisma.listing.findMany({
      orderBy: [{ promoted: 'desc' }, { reviewCount: 'desc' }],
      include: { business: { select: { name: true } } },
      take: 10,
    }),
    prisma.promotion.findMany({
      where: { active: true },
      take: 5,
    }),
  ]);

  const popularDestinations = [
    { id: '1', name: 'Arusha', country: 'tanzania', image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400' },
    { id: '2', name: 'Serengeti', country: 'tanzania', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400' },
    { id: '3', name: 'Nairobi', country: 'kenya', image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400' },
    { id: '4', name: 'Mombasa', country: 'kenya', image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400' },
    { id: '5', name: 'Kigali', country: 'rwanda', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400' },
  ];

  res.json({
    topStories: featuredStories,
    categories: ['accommodation', 'restaurants', 'transport', 'tour_packages', 'entertainment'],
    trendingListings,
    popularDestinations,
    promotions,
  });
});

export const homeRouter = router;
