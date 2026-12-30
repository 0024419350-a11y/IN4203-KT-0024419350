import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatPrice } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
  const initial = homestay.name.trim().charAt(0).toUpperCase();
  const distance = distanceKm(SCHOOL, { lat: homestay.lat, lng: homestay.lng });

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.name}>{homestay.name}</Text>
            <Text style={styles.area}>{homestay.area}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricRow}>
          <View style={styles.metricBox}>
            <Text style={styles.metricLabel}>Giá mỗi đêm</Text>
            <Text style={styles.priceValue}>
              {formatPrice(homestay.price)} / đêm
            </Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={styles.metricLabel}>Khoảng cách tới Trường</Text>
            <Text style={styles.metricValue}>{distance.toFixed(1)} km</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.descSection}>
          <Text style={styles.sectionTitle}>Mô tả</Text>
          <Text style={styles.descText}>{homestay.desc}</Text>
        </View>
      </View>

      <Pressable
        onPress={() => navigation.navigate('Booking', { homestay })}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>Đặt phòng</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    padding: space.md,
    gap: space.md,
    paddingBottom: space.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#e5e5ea',
    padding: space.lg,
    gap: space.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '700',
  },
  headerInfo: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.ink,
  },
  area: {
    fontSize: 15,
    color: colors.mute,
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e5ea',
  },
  metricRow: {
    flexDirection: 'row',
    gap: space.md,
  },
  metricBox: {
    flex: 1,
    gap: 4,
  },
  metricLabel: {
    fontSize: 13,
    color: colors.mute,
  },
  priceValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.brand,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  descSection: {
    gap: space.sm,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  descText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.ink,
  },
  button: {
    backgroundColor: colors.brand,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
