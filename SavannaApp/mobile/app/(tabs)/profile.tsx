import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/context/ThemeContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <View style={[styles.avatarPlaceholder, { backgroundColor: colors.gold + '40' }]}>
          <Ionicons name="person" size={48} color={colors.gold} />
        </View>
        <Text style={[styles.guest, { color: colors.text }]}>Guest</Text>
        <Text style={[styles.hint, { color: colors.textSecondary }]}>
          Sign in to save places & share experiences
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.menuItem, { borderBottomColor: colors.border }]}
        onPress={() => router.push('/auth/login')}
      >
        <Text style={[styles.menuLabel, { color: colors.text }]}>Sign In</Text>
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.menuItem, { borderBottomColor: colors.border }]}
        onPress={() => router.push('/settings')}
      >
        <Text style={[styles.menuLabel, { color: colors.text }]}>Settings</Text>
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  avatarPlaceholder: { width: 96, height: 96, borderRadius: 48, justifyContent: 'center', alignItems: 'center' },
  guest: { fontSize: 20, fontWeight: '600', marginTop: 12 },
  hint: { fontSize: 14, marginTop: 4 },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  menuLabel: { fontSize: 16 },
});
