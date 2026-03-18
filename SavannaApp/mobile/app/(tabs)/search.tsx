import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/context/ThemeContext';
import { endpoints } from '../../src/config/api';
import { CATEGORIES } from '../../src/constants/categories';
import type { Listing } from '../../src/types';

export default function SearchScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ q?: string; category?: string }>();
  const { colors, isDark } = useTheme();
  const [query, setQuery] = useState(params.q || '');
  const [category, setCategory] = useState(params.category || '');
  const [results, setResults] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);

  const runSearch = () => {
    if (!query && !category) return;
    setLoading(true);
    const searchParams = new URLSearchParams();
    if (query) searchParams.set('q', query);
    if (category) searchParams.set('category', category);
    fetch(`${endpoints.search}?${searchParams}`)
      .then((r) => r.json())
      .then(setResults)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (params.q || params.category) runSearch();
  }, [params.q, params.category]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.searchBar, { backgroundColor: colors.surface }]}>
        <Ionicons name="search" size={20} color={colors.textSecondary} />
        <TextInput
          placeholder="Hotel under $100 in Arusha..."
          placeholderTextColor={colors.textSecondary}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={runSearch}
          returnKeyType="search"
          style={[styles.input, { color: colors.text }]}
        />
        <TouchableOpacity onPress={runSearch}>
          <Text style={{ color: colors.gold, fontWeight: '600' }}>Search</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.filterLabel, { color: colors.textSecondary }]}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c.key}
            style={[
              styles.filterChip,
              {
                backgroundColor: category === c.key ? colors.gold : colors.surface,
              },
            ]}
            onPress={() => setCategory(category === c.key ? '' : c.key)}
          >
            <Text
              style={[
                styles.filterChipText,
                { color: category === c.key ? '#000' : colors.text },
              ]}
            >
              {c.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.gold} />
        </View>
      ) : (
        <ScrollView
          style={styles.results}
          contentContainerStyle={styles.resultsContent}
          showsVerticalScrollIndicator={false}
        >
          {results.length === 0 && (query || category) ? (
            <Text style={[styles.empty, { color: colors.textSecondary }]}>
              No results. Try different filters.
            </Text>
          ) : (
            results.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.resultCard, { backgroundColor: colors.surface }]}
                onPress={() => router.push(`/listing/${item.id}`)}
              >
                <Image
                  source={{ uri: item.images[0] || 'https://via.placeholder.com/120' }}
                  style={styles.resultImage}
                />
                <View style={styles.resultInfo}>
                  <Text style={[styles.resultTitle, { color: colors.text }]} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <View style={styles.resultMeta}>
                    <Ionicons name="star" size={14} color={colors.gold} />
                    <Text style={[styles.resultRating, { color: colors.textSecondary }]}>
                      {item.rating?.toFixed(1)} ({item.reviewCount})
                    </Text>
                  </View>
                  <Text style={[styles.resultPrice, { color: colors.gold }]}>
                    {item.priceDisplay || (item.priceMin ? `From $${item.priceMin}` : '—')}
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    height: 48,
    gap: 12,
  },
  input: { flex: 1, fontSize: 16 },
  filterLabel: { fontSize: 12, marginHorizontal: 20, marginBottom: 8 },
  filters: { marginBottom: 16, paddingHorizontal: 20 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  filterChipText: { fontSize: 14 },
  results: { flex: 1 },
  resultsContent: { paddingHorizontal: 20, paddingBottom: 24 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { textAlign: 'center', marginTop: 48 },
  resultCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  resultImage: { width: 100, height: 80, borderRadius: 8, backgroundColor: '#eee' },
  resultInfo: { flex: 1, marginLeft: 12, justifyContent: 'space-between' },
  resultTitle: { fontSize: 16, fontWeight: '600' },
  resultRating: { fontSize: 12 },
  resultPrice: { fontSize: 14, fontWeight: '600' },
});
