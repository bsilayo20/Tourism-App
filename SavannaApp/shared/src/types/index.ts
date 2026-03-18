export type UserRole = 'tourist' | 'business' | 'admin';

export type ListingCategory = 
  | 'accommodation' 
  | 'restaurants' 
  | 'transport' 
  | 'tour_packages' 
  | 'entertainment';

export type Country = 'tanzania' | 'kenya' | 'uganda' | 'rwanda' | 'burundi';

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
  role: UserRole;
  country?: Country;
  profilePublic: boolean;
  verifiedInfluencer: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Business {
  id: string;
  ownerId: string;
  name: string;
  category: ListingCategory;
  description?: string;
  country: Country;
  region?: string;
  city?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Listing {
  id: string;
  businessId: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  listingId: string;
  userId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  images: string[];
  location?: string;
  country?: Country;
  tags: string[];
  visibleTo: 'public' | 'followers' | 'private';
  createdAt: string;
  updatedAt: string;
}

export interface SavedPlace {
  id: string;
  userId: string;
  listingId: string;
  createdAt: string;
}

export interface Promotion {
  id: string;
  listingId?: string;
  imageUrl: string;
  title: string;
  linkUrl?: string;
  active: boolean;
  startDate: string;
  endDate: string;
  createdAt: string;
}
