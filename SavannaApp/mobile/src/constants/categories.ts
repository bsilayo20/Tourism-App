import { ListingCategory } from '../types';

export const CATEGORIES: { key: ListingCategory; label: string; icon: string }[] = [
  { key: 'accommodation', label: 'Accommodation', icon: 'bed' },
  { key: 'restaurants', label: 'Food', icon: 'restaurant' },
  { key: 'transport', label: 'Transport', icon: 'car' },
  { key: 'tour_packages', label: 'Tours', icon: 'map' },
  { key: 'entertainment', label: 'Entertainment', icon: 'music-note' },
];
