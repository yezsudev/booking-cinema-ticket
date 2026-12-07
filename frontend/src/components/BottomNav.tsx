import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { IconName } from '../theme/icons';
import { colors, font } from '../theme/tokens';
import { Icon } from './Icon';

export type TabKey = 'discover' | 'tickets' | 'offers' | 'account';

const tabs: { key: TabKey; label: string; icon: IconName }[] = [
  { key: 'discover', label: 'Khám phá', icon: 'home' },
  { key: 'tickets', label: 'Vé của tôi', icon: 'ticket' },
  { key: 'offers', label: 'Ưu đãi', icon: 'gift' },
  { key: 'account', label: 'Tài khoản', icon: 'user' },
];

type Props = { active: TabKey; onChange: (t: TabKey) => void; bottomInset: number };

export function BottomNav({ active, onChange, bottomInset }: Props) {
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(bottomInset, 8) }]} accessibilityRole="tablist">
      {tabs.map((t) => {
        const selected = t.key === active;
        const color = selected ? colors.primary : colors.textMuted;
        return (
          <Pressable
            key={t.key}
            style={styles.item}
            onPress={() => onChange(t.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={t.label}
          >
            <Icon name={t.icon} size={22} color={color} />
            <Text style={[styles.label, { color, fontWeight: selected ? font.semibold : font.medium }]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 14,
    paddingHorizontal: 24,
    backgroundColor: colors.navBar,
  },
  item: { width: 72, alignItems: 'center', gap: 6 },
  label: { fontSize: 10 },
});
