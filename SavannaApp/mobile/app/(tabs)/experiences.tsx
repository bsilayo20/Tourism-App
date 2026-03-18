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
import type { Post } from '../../src/types';

export default function ExperiencesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(endpoints.posts)
      .then((r) => r.json())
      .then(setPosts)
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

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: colors.text }]}>Travel Experiences</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Stories, tips & inspiration from fellow travelers
      </Text>

      {posts.length === 0 ? (
        <View style={[styles.empty, { backgroundColor: colors.surface }]}>
          <Ionicons name="compass-outline" size={64} color={colors.border} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No experiences yet</Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Share your first travel story and inspire others
          </Text>
        </View>
      ) : (
        posts.map((post) => (
          <View key={post.id} style={[styles.card, { backgroundColor: colors.surface }]}>
            <View style={styles.cardHeader}>
              {post.user?.avatarUrl ? (
                <Image source={{ uri: post.user.avatarUrl }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatarPlaceholder, { backgroundColor: colors.gold + '40' }]}>
                  <Text style={[styles.avatarText, { color: colors.gold }]}>
                    {post.user?.name?.[0] || '?'}
                  </Text>
                </View>
              )}
              <View style={styles.cardHeaderText}>
                <View style={styles.nameRow}>
                  <Text style={[styles.author, { color: colors.text }]}>{post.user?.name || 'User'}</Text>
                  {post.user?.verifiedInfluencer && (
                    <Ionicons name="checkmark-circle" size={16} color={colors.gold} />
                  )}
                </View>
                {post.location && (
                  <Text style={[styles.location, { color: colors.textSecondary }]}>{post.location}</Text>
                )}
              </View>
            </View>
            {post.images?.[0] && (
              <Image source={{ uri: post.images[0] }} style={styles.postImage} />
            )}
            <Text style={[styles.postContent, { color: colors.text }]} numberOfLines={4}>
              {post.content}
            </Text>
          </View>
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
  emptyText: { fontSize: 14, marginTop: 8, textAlign: 'center' },
  card: { borderRadius: 16, padding: 16, marginBottom: 16, overflow: 'hidden' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  avatarPlaceholder: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 18, fontWeight: '600' },
  cardHeaderText: { marginLeft: 12, flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  author: { fontSize: 16, fontWeight: '600' },
  location: { fontSize: 12, marginTop: 2 },
  postImage: { width: '100%', height: 200, borderRadius: 12, marginBottom: 12 },
  postContent: { fontSize: 15, lineHeight: 22 },
});
