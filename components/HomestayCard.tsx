import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';
import { formatPrice } from '../utils/format';

interface HomestayCardProps {
  homestay: Homestay;
  isFavorite: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

export default function HomestayCard({
  homestay,
  isFavorite,
  onPress,
  onLongPress,
}: HomestayCardProps) {
  const initial = homestay.name.trim().charAt(0).toUpperCase();

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {homestay.name}
          </Text>
          {isFavorite ? <Text style={styles.heart}>❤️</Text> : null}
        </View>
        <Text style={styles.area} numberOfLines={1}>
          {homestay.area}
        </Text>
      </View>

      <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: '#e5e5ea',
  },
  cardPressed: {
    opacity: 0.75,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
    flexShrink: 1,
  },
  heart: {
    fontSize: 14,
  },
  area: {
    fontSize: 13,
    color: colors.mute,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.brand,
  },
});
