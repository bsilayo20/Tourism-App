export type ListingCategory =
  | 'accommodation'
  | 'restaurants'
  | 'transport'
  | 'tour_packages'
  | 'entertainment';

export type Country = 'tanzania' | 'kenya' | 'uganda' | 'rwanda' | 'burundi';

export interface Listing {
  id: string;
  title: string;
  description: string;
  category: ListingCategory;
  images: string[];
  priceMin?: number;
  priceMax?: number;
  priceDisplay?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  amenities: string[];
  contactPhone?: string;
  contactWhatsApp?: string;
  contactEmail?: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  promoted: boolean;
  country: Country;
  region?: string;
  city?: string;
  business?: { name: string };
}

export interface Post {
  id: string;
  content: string;
  images: string[];
  location?: string;
  createdAt: string;
  user?: { name: string; avatarUrl?: string; verifiedInfluencer?: boolean };
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  createdAt: string;
  user?: { name: string; avatarUrl?: string };
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  role: string;
  verifiedInfluencer?: boolean;
}
