import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font, spacing } from '../theme/tokens';
import { Icon } from './Icon';

export function Header({ city }: { city: string }) {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>ciné.</Text>
      <View style={styles.city}>
        <Text style={styles.cityLabel}>RẠP PHIM GẦN BẠN</Text>
        <Pressable style={styles.location} accessibilityRole="button" accessibilityLabel="Chọn thành phố">
          <Icon name="pin" size={15} />
          <Text style={styles.cityName}>{city}</Text>
          <Icon name="down" size={14} />
        </Pressable>
      </View>
      <Pressable style={styles.bell} accessibilityRole="button" accessibilityLabel="Thông báo">
        <Icon name="bell" size={20} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 78,
    paddingHorizontal: spacing.screen,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: { color: colors.primary, fontSize: 34, fontWeight: font.bold },
  city: { gap: 4 },
  cityLabel: { color: colors.textMuted, fontSize: 9, fontWeight: font.semibold },
  location: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cityName: { color: colors.text, fontSize: 12, fontWeight: font.medium },
  bell: { backgroundColor: colors.surface, borderRadius: 24, padding: 11 },
});
