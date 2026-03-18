import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.js';
import { listingsRouter } from './routes/listings.js';
import { reviewsRouter } from './routes/reviews.js';
import { postsRouter } from './routes/posts.js';
import { savedRouter } from './routes/saved.js';
import { usersRouter } from './routes/users.js';
import { adminRouter } from './routes/admin.js';
import { searchRouter } from './routes/search.js';
import { homeRouter } from './routes/home.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/auth', authRouter);
app.use('/api/listings', listingsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/posts', postsRouter);
app.use('/api/saved', savedRouter);
app.use('/api/users', usersRouter);
app.use('/api/admin', adminRouter);
app.use('/api/search', searchRouter);
app.use('/api/home', homeRouter);

app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Savanna API running on http://localhost:${PORT}`);
});
