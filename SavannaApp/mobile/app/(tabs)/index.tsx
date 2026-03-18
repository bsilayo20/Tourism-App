import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/context/ThemeContext';
import { endpoints } from '../../src/config/api';
import { CATEGORIES } from '../../src/constants/categories';
import type { Listing } from '../../src/types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75;
const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  accommodation: 'bed',
  restaurants: 'restaurant',
  transport: 'car',
  tour_packages: 'map',
  entertainment: 'musical-notes',
};

export default function HomeScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const [data, setData] = useState<{
    topStories: Listing[];
    trendingListings: Listing[];
    popularDestinations: { id: string; name: string; country: string; image: string }[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(endpoints.home)
      .then((r) => r.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.gold} />
      </View>
    );
  }

  const stories = data?.topStories ?? [];
  const trending = data?.trendingListings ?? [];
  const destinations = data?.popularDestinations ?? [];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Discover East Africa</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Tanzania • Kenya • Uganda • Rwanda • Burundi
        </Text>
      </View>

      {/* Top Tourism Stories */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Top Stories</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalScroll}
      >
        {stories.length ? (
          stories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.storyCard, { backgroundColor: colors.surface }]}
              onPress={() => router.push(`/listing/${item.id}`)}
              activeOpacity={0.9}
            >
              <Image
                source={{ uri: item.images[0] || 'https://via.placeholder.com/300x180' }}
                style={styles.storyImage}
              />
              <View style={styles.storyOverlay}>
                <Text style={styles.storyTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <View style={styles.storyMeta}>
                  <Ionicons name="star" size={12} color="#C9A227" />
                  <Text style={styles.storyRating}>{item.rating?.toFixed(1)}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <PlaceholderCard colors={colors} />
        )}
      </ScrollView>

      {/* Service Categories */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Categories</Text>
      <View style={styles.categoriesGrid}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.categoryCard, { backgroundColor: colors.surface }]}
            onPress={() => router.push({ pathname: '/search', params: { category: cat.key } })}
          >
            <View style={[styles.categoryIcon, { backgroundColor: colors.gold + '20' }]}>
              <Ionicons
                name={CATEGORY_ICONS[cat.key] || 'ellipse'}
                size={24}
                color={colors.gold}
              />
            </View>
            <Text style={[styles.categoryLabel, { color: colors.text }]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Trending Listings */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Trending</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
        {trending.length ? (
          trending.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.trendingCard, { backgroundColor: colors.surface }]}
              onPress={() => router.push(`/listing/${item.id}`)}
            >
              <Image
                source={{ uri: item.images[0] || 'https://via.placeholder.com/200x140' }}
                style={styles.trendingImage}
              />
              <Text style={[styles.trendingTitle, { color: colors.text }]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={[styles.trendingPrice, { color: colors.gold }]}>
                {item.priceDisplay || (item.priceMin ? `From $${item.priceMin}` : 'View details')}
              </Text>
            </TouchableOpacity>
          ))
        ) : (
          <PlaceholderCard colors={colors} compact />
        )}
      </ScrollView>

      {/* Popular Destinations */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Destinations</Text>
      <View style={styles.destinations}>
        {destinations.map((d) => (
          <TouchableOpacity
            key={d.id}
            style={[styles.destinationCard, { backgroundColor: colors.surface }]}
            onPress={() => router.push({ pathname: '/search', params: { q: d.name } })}
          >
            <Image source={{ uri: d.image }} style={styles.destinationImage} />
            <View style={styles.destinationOverlay}>
              <Text style={styles.destinationName}>{d.name}</Text>
              <Text style={styles.destinationCountry}>{d.country}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

function PlaceholderCard({ colors, compact }: { colors: any; compact?: boolean }) {
  return (
    <View
      style={[
        compact ? styles.trendingCard : styles.storyCard,
        { backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center' },
      ]}
    >
      <Ionicons name="image-outline" size={48} color={colors.border} />
      <Text style={[styles.placeholderText, { color: colors.textSecondary }]}>No listings yet</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 24 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { fontSize: 14, marginTop: 4 },
  sectionTitle: { fontSize: 20, fontWeight: '600', marginHorizontal: 20, marginBottom: 12 },
  horizontalScroll: { paddingHorizontal: 20, gap: 16, paddingRight: 36 },
  storyCard: {
    width: CARD_WIDTH,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
  },
  storyImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  storyOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  storyTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },
  storyMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 4 },
  storyRating: { color: '#C9A227', fontSize: 12 },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  categoryCard: {
    width: (width - 52) / 5 - 4,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  categoryIcon: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  categoryLabel: { fontSize: 11, textAlign: 'center' },
  trendingCard: { width: 160, marginRight: 16 },
  trendingImage: { width: 160, height: 120, borderRadius: 12, backgroundColor: '#eee' },
  trendingTitle: { fontSize: 14, fontWeight: '600', marginTop: 8 },
  trendingPrice: { fontSize: 12, marginTop: 4 },
  destinations: { paddingHorizontal: 20, gap: 12 },
  destinationCard: { height: 100, borderRadius: 12, overflow: 'hidden' },
  destinationImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  destinationOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  destinationName: { color: '#fff', fontSize: 18, fontWeight: '600' },
  destinationCountry: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  placeholderText: { fontSize: 12, marginTop: 8 },
});
