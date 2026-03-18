export const CATEGORIES = {
  accommodation: { label: 'Accommodation', icon: 'bed' },
  restaurants: { label: 'Food & Restaurants', icon: 'restaurant' },
  transport: { label: 'Transport', icon: 'directions-car' },
  tour_packages: { label: 'Tour Packages', icon: 'explore' },
  entertainment: { label: 'Entertainment', icon: 'local-activity' },
} as const;

export const COUNTRIES = [
  'tanzania',
  'kenya',
  'uganda',
  'rwanda',
  'burundi',
] as const;

export const COUNTRIES_DISPLAY: Record<string, string> = {
  tanzania: 'Tanzania',
  kenya: 'Kenya',
  uganda: 'Uganda',
  rwanda: 'Rwanda',
  burundi: 'Burundi',
};
