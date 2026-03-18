import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/context/ThemeContext';
import { endpoints } from '../../src/config/api';
import type { Listing, Review } from '../../src/types';

const { width } = Dimensions.get('window');

export default function ListingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const [listing, setListing] = useState<Listing | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      fetch(endpoints.listing(id)).then((r) => r.json()),
      fetch(endpoints.reviews(id)).then((r) => r.json()),
    ])
      .then(([listingData, reviewsData]) => {
        setListing(listingData);
        setReviews(reviewsData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.gold} />
      </View>
    );
  }

  if (!listing) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Listing not found</Text>
      </View>
    );
  }

  const callPhone = () => {
    if (listing.contactPhone) Linking.openURL(`tel:${listing.contactPhone}`);
  };
  const openWhatsApp = () => {
    if (listing.contactWhatsApp)
      Linking.openURL(`https://wa.me/${listing.contactWhatsApp.replace(/\D/g, '')}`);
  };
  const openEmail = () => {
    if (listing.contactEmail) Linking.openURL(`mailto:${listing.contactEmail}`);
  };
  const openMap = () => {
    if (listing.latitude && listing.longitude)
      Linking.openURL(
        `https://www.google.com/maps/search/?api=1&query=${listing.latitude},${listing.longitude}`
      );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>

      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.gallery}
      >
        {(listing.images?.length ? listing.images : ['https://via.placeholder.com/400x300']).map(
          (uri, i) => (
            <Image key={i} source={{ uri }} style={styles.galleryImage} />
          )
        )}
      </ScrollView>

      <View style={styles.body}>
        <Text style={[styles.title, { color: colors.text }]}>{listing.title}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={18} color={colors.gold} />
          <Text style={[styles.rating, { color: colors.text }]}>
            {listing.rating?.toFixed(1)} ({listing.reviewCount} reviews)
          </Text>
        </View>
        {listing.priceDisplay && (
          <Text style={[styles.price, { color: colors.gold }]}>{listing.priceDisplay}</Text>
        )}

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Description</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {listing.description}
        </Text>

        {listing.amenities?.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Amenities</Text>
            <View style={styles.amenities}>
              {listing.amenities.map((a, i) => (
                <View key={i} style={[styles.amenityChip, { backgroundColor: colors.surface }]}>
                  <Text style={[styles.amenityText, { color: colors.text }]}>{a}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Location</Text>
        {listing.address && (
          <Text style={[styles.address, { color: colors.textSecondary }]}>{listing.address}</Text>
        )}
        {(listing.city || listing.region) && (
          <Text style={[styles.address, { color: colors.textSecondary }]}>
            {[listing.city, listing.region].filter(Boolean).join(', ')}
          </Text>
        )}
        {(listing.latitude && listing.longitude) && (
          <TouchableOpacity
            style={[styles.mapBtn, { backgroundColor: colors.surface }]}
            onPress={openMap}
          >
            <Ionicons name="map-outline" size={20} color={colors.gold} />
            <Text style={[styles.mapBtnText, { color: colors.text }]}>View on Map</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Contact</Text>
        <View style={styles.contactRow}>
          {listing.contactPhone && (
            <TouchableOpacity
              style={[styles.contactBtn, { backgroundColor: colors.gold }]}
              onPress={callPhone}
            >
              <Ionicons name="call" size={20} color="#000" />
              <Text style={styles.contactBtnText}>Call</Text>
            </TouchableOpacity>
          )}
          {listing.contactWhatsApp && (
            <TouchableOpacity
              style={[styles.contactBtn, { backgroundColor: '#25D366' }]}
              onPress={openWhatsApp}
            >
              <Ionicons name="logo-whatsapp" size={20} color="#fff" />
              <Text style={[styles.contactBtnText, { color: '#fff' }]}>WhatsApp</Text>
            </TouchableOpacity>
          )}
          {listing.contactEmail && (
            <TouchableOpacity
              style={[styles.contactBtn, { backgroundColor: colors.surface }]}
              onPress={openEmail}
            >
              <Ionicons name="mail" size={20} color={colors.text} />
              <Text style={[styles.contactBtnText, { color: colors.text }]}>Email</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Reviews</Text>
        {reviews.length === 0 ? (
          <Text style={[styles.noReviews, { color: colors.textSecondary }]}>No reviews yet</Text>
        ) : (
          reviews.slice(0, 5).map((r) => (
            <View key={r.id} style={[styles.reviewCard, { backgroundColor: colors.surface }]}>
              <View style={styles.reviewHeader}>
                <Text style={[styles.reviewAuthor, { color: colors.text }]}>{r.user?.name}</Text>
                <View style={styles.stars}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Ionicons
                      key={s}
                      name={s <= r.rating ? 'star' : 'star-outline'}
                      size={14}
                      color={colors.gold}
                    />
                  ))}
                </View>
              </View>
              {r.comment && (
                <Text style={[styles.reviewComment, { color: colors.textSecondary }]}>
                  {r.comment}
                </Text>
              )}
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 40 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backBtn: {
    position: 'absolute',
    top: 48,
    left: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gallery: { height: 280 },
  galleryImage: { width, height: 280, resizeMode: 'cover' },
  body: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 6 },
  rating: { fontSize: 16 },
  price: { fontSize: 18, fontWeight: '600', marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 24, marginBottom: 8 },
  description: { fontSize: 15, lineHeight: 22 },
  amenities: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  amenityChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  amenityText: { fontSize: 14 },
  address: { fontSize: 14 },
  mapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginTop: 8,
    gap: 8,
  },
  mapBtnText: { fontSize: 16 },
  contactRow: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  contactBtnText: { fontSize: 16, fontWeight: '600', color: '#000' },
  reviewCard: { padding: 16, borderRadius: 12, marginBottom: 12 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewAuthor: { fontWeight: '600' },
  stars: { flexDirection: 'row', gap: 2 },
  reviewComment: { marginTop: 8, fontSize: 14 },
  noReviews: { fontStyle: 'italic' },
});
