# East Africa Tourism Discovery App

A modern tourism discovery platform connecting tourists with service providers across East Africa (Tanzania, Kenya, Uganda, Rwanda, Burundi).

## Architecture Overview

```
SavannaApp/
├── mobile/          # React Native (Expo) app
├── backend/         # Node.js Express API
├── database/        # Database schema & migrations
└── shared/          # Shared types & constants
```

## Tech Stack

- **Mobile**: React Native (Expo), TypeScript, React Navigation
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL (Prisma ORM)
- **Auth**: JWT + role-based access (Tourist, Business, Admin)

## User Types

1. **Tourists** - Browse, search, save, share experiences
2. **Business Owners** - Dashboard, reviews, promotions view (listings managed by Admin)
3. **Admin** - Full platform management

## Categories

- Accommodation | Restaurants | Transport | Tour Packages | Entertainment

## Quick Start

```bash
# Backend
cd backend && npm install && npm run dev

# Mobile
cd mobile && npm install && npx expo start
```

## Environment

Copy `.env.example` to `.env` in each package and configure.
