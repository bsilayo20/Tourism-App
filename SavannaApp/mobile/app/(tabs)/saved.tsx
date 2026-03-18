import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/context/ThemeContext';
import { endpoints } from '../../src/config/api';
import type { Listing } from '../../src/types';

interface SavedItem {
  id: string;
  listing: Listing;
}

export default function SavedScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [saved, setSaved] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Requires auth - for demo show empty state
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.gold} />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: colors.text }]}>Saved Places</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Your bookmarked listings
      </Text>

      {saved.length === 0 ? (
        <View style={[styles.empty, { backgroundColor: colors.surface }]}>
          <Ionicons name="bookmark-outline" size={64} color={colors.border} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No saved places</Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Save listings you like to find them here
          </Text>
          <TouchableOpacity
            style={[styles.exploreBtn, { backgroundColor: colors.gold }]}
            onPress={() => router.push('/(tabs)')}
          >
            <Text style={styles.exploreBtnText}>Explore</Text>
          </TouchableOpacity>
        </View>
      ) : (
        saved.map(({ id, listing }) => (
          <TouchableOpacity
            key={id}
            style={[styles.card, { backgroundColor: colors.surface }]}
            onPress={() => router.push(`/listing/${listing.id}`)}
          >
            <Image
              source={{ uri: listing.images[0] || 'https://via.placeholder.com/120' }}
              style={styles.cardImage}
            />
            <View style={styles.cardInfo}>
              <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={2}>
                {listing.title}
              </Text>
              <View style={styles.cardMeta}>
                <Ionicons name="star" size={14} color={colors.gold} />
                <Text style={[styles.cardRating, { color: colors.textSecondary }]}>
                  {listing.rating?.toFixed(1)}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontSize: 14, marginTop: 4, marginBottom: 24 },
  empty: {
    padding: 40,
    borderRadius: 16,
    alignItems: 'center',
  },
  emptyTitle: { fontSize: 18, fontWeight: '600', marginTop: 16 },
  emptyText: { fontSize: 14, marginTop: 8, textAlign: 'center', marginBottom: 24 },
  exploreBtn: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  exploreBtnText: { color: '#000', fontWeight: '600' },
  card: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardImage: { width: 100, height: 80, borderRadius: 8, backgroundColor: '#eee' },
  cardInfo: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardRating: { fontSize: 12, marginTop: 4 },
});
