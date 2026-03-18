# East Africa Tourism Discovery App - Architecture

## Project Structure

```
SavannaApp/
├── mobile/                 # React Native (Expo) app
│   ├── app/
│   │   ├── (tabs)/         # Bottom nav: Home, Search, Experiences, Saved, Profile
│   │   ├── auth/           # Login, Register
│   │   ├── listing/[id].tsx # Listing detail
│   │   └── settings.tsx    # Dark mode, etc.
│   └── src/
│       ├── config/         # API endpoints
│       ├── constants/      # Categories
│       ├── context/        # Theme (light/dark)
│       ├── theme/          # Colors (black, white, gold)
│       └── types/
├── backend/                # Express API
│   ├── prisma/             # DB schema
│   └── src/
│       ├── routes/         # auth, listings, search, posts, reviews, saved, admin, home
│       └── middleware/     # JWT auth, role guard
├── database/
│   └── schema.sql          # Raw PostgreSQL schema
└── shared/                 # Shared types & constants
```

## Database Models

- **users** - Tourist, business, admin roles; profile settings; verified influencer flag
- **businesses** - Linked to owner; category, location
- **listings** - Admin-created; images, amenities, contact, rating, featured/promoted
- **reviews** - One per user per listing; rating + comment
- **posts** - Social experiences; content, images, visibility
- **saved_places** - User bookmarks
- **promotions** - Advertisements; optional listing link

## API Summary

| Route | Auth | Description |
|-------|------|-------------|
| POST /api/auth/register | - | Register (tourist/business/admin) |
| POST /api/auth/login | - | Login, returns JWT |
| GET /api/home | - | Featured, trending, destinations |
| GET /api/listings | - | List with filters |
| GET /api/listings/:id | - | Detail + reviews |
| GET /api/search | - | q, category, minPrice, maxPrice, minRating, amenities |
| GET /api/search/nl?query= | - | NL search (MVP pattern-based) |
| GET /api/posts | - | Public experiences feed |
| POST /api/posts | ✓ | Create post |
| GET /api/saved | ✓ | User saved places |
| POST /api/saved | ✓ | Save listing |
| DELETE /api/saved/:listingId | ✓ | Unsave |
| GET /api/reviews/listing/:id | - | Listing reviews |
| POST /api/reviews | ✓ | Add/update review |
| GET /api/admin/* | Admin | CRUD listings, posts, promotions |

## UI Design System

- **Primary**: Black (#000), White (#FFF)
- **Accent**: Gold (#C9A227)
- **Dark mode**: Full support via Settings
- **Style**: Premium, minimal; image-focused; category icons (not large images)

## Search Features

- **Traditional filters**: location, price, category, rating, amenities
- **Natural language** (MVP): Parses patterns like "hotel in Arusha", "under $100"
- **Production**: Integrate OpenAI/Claude for full NL understanding
