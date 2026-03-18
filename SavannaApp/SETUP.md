# Complete Setup Procedure

Step-by-step procedure and commands to run the East Africa Tourism Discovery App.

---

## PREREQUISITES

### 1. Install Node.js
- Download: https://nodejs.org/ (LTS)
- Run installer, enable "Add to PATH"
- Restart PowerShell

**Verify:**
```powershell
node --version
npm --version
```

### 2. Install PostgreSQL
- Download: https://www.postgresql.org/download/windows/
- Run installer, note the password for `postgres` user
- Add to PATH (installer option) or add `C:\Program Files\PostgreSQL\16\bin` to PATH manually

**Verify:**
```powershell
psql --version
```

---

## SETUP COMMANDS

### Step 1: Create Database
```powershell
cd E:\SavannaApp

# Create database (run as postgres user)
psql -U postgres -c "CREATE DATABASE savanna_db;"

# Run schema
psql -U postgres -d savanna_db -f database\schema.sql
```

### Step 2: Backend
```powershell
cd E:\SavannaApp\backend

# Copy env file
copy .env.example .env

# Edit .env (use Notepad or any editor):
# - DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/savanna_db"
# - JWT_SECRET="any-random-secret-string"

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Start backend
npm run dev
```

Keep this terminal open. Backend runs at http://localhost:3001

### Step 3: Mobile (new terminal)
```powershell
cd E:\SavannaApp\mobile

# Install dependencies
npm install

# Create placeholder icons (if missing)
node ..\scripts\create-assets.js

# Start Expo
npx expo start
```

Press `w` for web, `a` for Android emulator, or scan QR with Expo Go on your phone.

---

## QUICK REFERENCE - All Commands in Order

```powershell
# 1. Prerequisites (one-time)
node --version
psql --version

# 2. Database
cd E:\SavannaApp
psql -U postgres -c "CREATE DATABASE savanna_db;"
psql -U postgres -d savanna_db -f database\schema.sql

# 3. Backend
cd E:\SavannaApp\backend
copy .env.example .env
# Edit .env with your DATABASE_URL and JWT_SECRET
npm install
npx prisma generate
npm run dev

# 4. Mobile (new terminal)
cd E:\SavannaApp\mobile
npm install
node ..\scripts\create-assets.js
npx expo start
```

---

## TROUBLESHOOTING

| Error | Fix |
|-------|-----|
| `psql` not found | Add PostgreSQL `bin` folder to PATH |
| `node` or `npm` not found | Install Node.js, add to PATH, restart PowerShell |
| `CREATE DATABASE` fails | Use pgAdmin or check postgres user password |
| `schema.sql` fails | Ensure database exists; check for syntax errors in schema |
| Backend `ECONNREFUSED` | PostgreSQL not running; start service from Services (postgresql-x64-16) |
| Mobile can't reach API | Use your PC IP instead of localhost: `http://192.168.x.x:3001/api` in mobile config |

---

## ALTERNATIVE SETUP OPTIONS

Use these if you prefer not to use the default tools or if they don’t work on your machine.

---

### Alternative 1: Install Node.js (other methods)

| Method | Command / Link |
|--------|----------------|
| **winget** (Windows) | `winget install OpenJS.NodeJS.LTS` |
| **Chocolatey** | `choco install nodejs-lts` |
| **fnm** (no admin, portable) | Install from https://github.com/Schniz/fnm then `fnm install --lts` |
| **nvm-windows** | https://github.com/coreybutler/nvm-windows then `nvm install lts` |

Restart PowerShell after installing, then run `node --version`.

---

### Alternative 2: Database (instead of local PostgreSQL)

| Option | Use when | How |
|--------|----------|-----|
| **SQLite** | No database server, simple file DB | Backend can be changed to use SQLite + Prisma (no `psql` needed). |
| **Docker PostgreSQL** | You have Docker | `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:16` then use `postgresql://postgres:postgres@localhost:5432/postgres` in `.env`. |
| **Neon (cloud)** | Free hosted Postgres | Sign up at https://neon.tech → create project → copy connection string into `DATABASE_URL` in `.env`. No local PostgreSQL or `psql`. |
| **Supabase** | Free hosted Postgres + UI | Sign up at https://supabase.com → new project → Settings → Database → connection string → use in `.env`. |
| **pgAdmin (GUI)** | Prefer GUI over `psql` | Install pgAdmin, create database `savanna_db`, then use Query Tool and run the contents of `database\schema.sql`. |

---

### Alternative 3: Run backend without local PostgreSQL

- Use a **cloud PostgreSQL** (Neon or Supabase) and set `DATABASE_URL` in `backend\.env` to their connection string.
- Then you only run:
  ```powershell
  cd E:\SavannaApp\backend
  copy .env.example .env
  # Edit .env: paste Neon/Supabase DATABASE_URL
  npm install
  npx prisma generate
  npm run dev
  ```
- No `psql` or local PostgreSQL installation needed.

---

### Alternative 4: Run mobile app

| Option | Command |
|--------|---------|
| **Web browser** | `cd E:\SavannaApp\mobile` then `npx expo start --web` (opens in browser, no phone/emulator). |
| **Yarn instead of npm** | `yarn` then `yarn expo start` (install Yarn: `npm install -g yarn` or `corepack enable`). |
| **pnpm instead of npm** | `pnpm install` then `pnpm exec expo start` (install: `npm install -g pnpm`). |

---

### Alternative 5: One-time setup without `create-assets.js`

If you don’t run the script, add these files manually so Expo doesn’t complain:

- Create `mobile\assets\icon.png`, `splash.png`, `adaptive-icon.png`, `favicon.png` (any small PNG, e.g. 1x1 pixel),  
  **or**
- Use Expo’s default template to get assets:  
  `npx create-expo-app@latest temp-app --template blank`  
  then copy `temp-app\assets\*` into `E:\SavannaApp\mobile\assets\`.

---

### Summary: minimal path (no PostgreSQL, no psql)

1. Install Node.js (any method above).
2. Use **Neon.tech** or **Supabase** to get a free `DATABASE_URL`.
3. Put that URL in `backend\.env` as `DATABASE_URL`.
4. Run backend: `cd backend` → `npm install` → `npx prisma generate` → `npm run dev`.
5. Run mobile: `cd mobile` → `npm install` → `npx expo start --web` (browser only).
