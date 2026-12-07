import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, font, spacing } from '../theme/tokens';
import { Icon } from './Icon';

export type Category = 'now' | 'soon';

type Props = {
  category: Category;
  onCategoryChange: (c: Category) => void;
  query: string;
  onQueryChange: (q: string) => void;
};

export function Discover({ category, onCategoryChange, query, onQueryChange }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.search}>
        <Icon name="search" size={20} />
        <TextInput
          style={styles.input}
          placeholder="Tìm phim, rạp chiếu..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={onQueryChange}
          accessibilityLabel="Tìm phim, rạp chiếu"
        />
      </View>
      <View style={styles.tabs}>
        {(
          [
            ['now', 'Đang chiếu'],
            ['soon', 'Sắp chiếu'],
          ] as const
        ).map(([key, label]) => {
          const active = category === key;
          return (
            <Pressable
              key={key}
              onPress={() => onCategoryChange(key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.tab, active ? styles.tabActive : null]}>{label}</Text>
            </Pressable>
          );
        })}
        <Pressable accessibilityRole="link">
          <Text style={styles.all}>Tất cả</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 8, paddingHorizontal: spacing.screen, gap: 16, height: 106 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingLeft: 14,
    height: 46,
  },
  input: { flex: 1, color: colors.text, fontSize: 13, height: '100%' },
  tabs: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  tab: { color: colors.textMuted, fontSize: 17, fontWeight: font.medium },
  tabActive: { color: colors.text, fontWeight: font.bold },
  all: { color: colors.primary, fontSize: 12, fontWeight: font.medium },
});
