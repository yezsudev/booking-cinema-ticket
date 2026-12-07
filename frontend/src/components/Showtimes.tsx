import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ScheduleDay, Showtime } from '../data/mock';
import { colors, font, spacing } from '../theme/tokens';

type Props = {
  month: string;
  days: ScheduleDay[];
  selectedDay: string;
  onSelectDay: (id: string) => void;
  cinema: { name: string; distance: string };
  showtimes: Showtime[];
  selectedShowtime: string | null;
  onSelectShowtime: (id: string) => void;
};

export function Showtimes(p: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.heading}>Chọn suất chiếu</Text>
        <Text style={styles.month}>{p.month}  ›</Text>
      </View>

      <View style={styles.items}>
        {p.days.map((d) => {
          const active = d.id === p.selectedDay;
          return (
            <Pressable
              key={d.id}
              testID={`day-${d.id}`}
              style={[styles.day, active ? styles.dayActive : null]}
              onPress={() => p.onSelectDay(d.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`${d.label} ${d.day}`}
            >
              <Text style={[styles.dayLabel, active ? styles.dayLabelActive : null]}>{d.label}</Text>
              <Text style={[styles.dayNum, active ? styles.dayNumActive : null]}>{d.day}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.row}>
        <Text style={styles.cinema}>{p.cinema.name}</Text>
        <Text style={styles.distance}>{p.cinema.distance}  ·  Đổi rạp ›</Text>
      </View>

      <View style={styles.items}>
        {p.showtimes.map((s) => {
          const active = s.id === p.selectedShowtime;
          return (
            <Pressable
              key={s.id}
              testID={`showtime-${s.id}`}
              style={[styles.slot, active ? styles.slotActive : null]}
              onPress={() => p.onSelectShowtime(s.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`Suất ${s.time}`}
            >
              <Text style={[styles.slotTime, active ? styles.slotTimeActive : null]}>{s.time}</Text>
              <Text style={styles.slotFormat}>{s.format}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 222,
    paddingTop: 4,
    paddingBottom: 16,
    paddingHorizontal: spacing.screen,
    justifyContent: 'space-between',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heading: { color: colors.text, fontSize: 19, fontWeight: font.bold },
  month: { color: colors.textSecondary, fontSize: 11, fontWeight: font.medium },
  items: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  day: { flex: 1, alignItems: 'center', gap: 5, paddingVertical: 10, borderRadius: 12, backgroundColor: colors.surface },
  dayActive: { backgroundColor: colors.primary },
  dayLabel: { color: colors.textMuted, fontSize: 9 },
  dayLabelActive: { color: '#252023', fontWeight: font.semibold },
  dayNum: { color: colors.text, fontSize: 18, fontWeight: font.bold },
  dayNumActive: { color: '#17191F' },
  cinema: { color: colors.text, fontSize: 12, fontWeight: font.semibold },
  distance: { color: colors.textSecondary, fontSize: 10 },
  slot: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingVertical: 8,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: colors.showtimeBorder,
    backgroundColor: colors.showtime,
  },
  slotActive: { backgroundColor: colors.showtimeSelected, borderColor: colors.primary },
  slotTime: { color: colors.textSoft, fontSize: 12, fontWeight: font.semibold },
  slotTimeActive: { color: colors.showtimeSelectedText },
  slotFormat: { color: colors.textSecondary, fontSize: 8 },
});
