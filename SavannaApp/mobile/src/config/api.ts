const API_BASE = __DEV__
  ? 'http://localhost:3001/api'
  : 'https://api.savanna-tourism.com/api';

export const endpoints = {
  auth: {
    login: `${API_BASE}/auth/login`,
    register: `${API_BASE}/auth/register`,
  },
  home: `${API_BASE}/home`,
  listings: `${API_BASE}/listings`,
  listing: (id: string) => `${API_BASE}/listings/${id}`,
  search: `${API_BASE}/search`,
  searchNl: `${API_BASE}/search/nl`,
  reviews: (listingId: string) => `${API_BASE}/reviews/listing/${listingId}`,
  posts: `${API_BASE}/posts`,
  saved: `${API_BASE}/saved`,
  user: (id: string) => `${API_BASE}/users/${id}`,
  me: `${API_BASE}/users/me`,
};
