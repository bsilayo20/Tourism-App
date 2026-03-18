-- East Africa Tourism Discovery App - PostgreSQL Schema
-- Scalable startup-level database design

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Enums
CREATE TYPE user_role AS ENUM ('tourist', 'business', 'admin');
CREATE TYPE listing_category AS ENUM ('accommodation', 'restaurants', 'transport', 'tour_packages', 'entertainment');
CREATE TYPE country AS ENUM ('tanzania', 'kenya', 'uganda', 'rwanda', 'burundi');
CREATE TYPE post_visibility AS ENUM ('public', 'followers', 'private');

-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  role user_role NOT NULL DEFAULT 'tourist',
  country country,
  profile_public BOOLEAN DEFAULT true,
  verified_influencer BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Businesses (linked to business owner users)
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  category listing_category NOT NULL,
  description TEXT,
  country country NOT NULL,
  region VARCHAR(100),
  city VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Listings (created by Admin, linked to business)
CREATE TABLE listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category listing_category NOT NULL,
  images TEXT[] DEFAULT '{}',
  price_min DECIMAL(12, 2),
  price_max DECIMAL(12, 2),
  price_display VARCHAR(50),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  address TEXT,
  amenities TEXT[] DEFAULT '{}',
  contact_phone VARCHAR(50),
  contact_whatsapp VARCHAR(50),
  contact_email VARCHAR(255),
  rating DECIMAL(3, 2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT false,
  promoted BOOLEAN DEFAULT false,
  country country NOT NULL,
  region VARCHAR(100),
  city VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(listing_id, user_id)
);

-- Posts (social experience sharing)
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  images TEXT[] DEFAULT '{}',
  location VARCHAR(255),
  country country,
  tags TEXT[] DEFAULT '{}',
  visible_to post_visibility DEFAULT 'public',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved places
CREATE TABLE saved_places (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  listing_id UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, listing_id)
);

-- Promotions / Advertisements
CREATE TABLE promotions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id UUID REFERENCES listings(id) ON DELETE SET NULL,
  image_url TEXT NOT NULL,
  title VARCHAR(255) NOT NULL,
  link_url TEXT,
  active BOOLEAN DEFAULT true,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_listings_category ON listings(category);
CREATE INDEX idx_listings_country ON listings(country);
CREATE INDEX idx_listings_rating ON listings(rating DESC);
CREATE INDEX idx_listings_featured ON listings(featured) WHERE featured = true;
CREATE INDEX idx_listings_search ON listings USING GIN (to_tsvector('english', title || ' ' || COALESCE(description, '')));
CREATE INDEX idx_reviews_listing ON reviews(listing_id);
CREATE INDEX idx_posts_user ON posts(user_id);
CREATE INDEX idx_posts_visible ON posts(visible_to) WHERE visible_to = 'public';
CREATE INDEX idx_saved_places_user ON saved_places(user_id);

-- Trigger to update listing rating on new review
CREATE OR REPLACE FUNCTION update_listing_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE listings 
  SET rating = (SELECT AVG(rating)::DECIMAL(3,2) FROM reviews WHERE listing_id = COALESCE(NEW.listing_id, OLD.listing_id)),
      review_count = (SELECT COUNT(*) FROM reviews WHERE listing_id = COALESCE(NEW.listing_id, OLD.listing_id))
  WHERE id = COALESCE(NEW.listing_id, OLD.listing_id);
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_listing_rating
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW EXECUTE PROCEDURE update_listing_rating();
