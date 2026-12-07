import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNav, type TabKey } from '../components/BottomNav';
import { Discover, type Category } from '../components/Discover';
import { FeaturedMovie } from '../components/FeaturedMovie';
import { Header } from '../components/Header';
import { Showtimes } from '../components/Showtimes';
import { carouselSize, cinema, featuredMovies, scheduleDays, showtimes } from '../data/mock';
import { colors, font } from '../theme/tokens';

/** Home / discover screen — Figma node 3:2 "Ciné • Đặt vé xem phim". */
export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabKey>('discover');
  const [category, setCategory] = useState<Category>('now');
  const [query, setQuery] = useState('');
  const [day, setDay] = useState(scheduleDays[0].id);
  const [showtime, setShowtime] = useState<string | null>('1945');
  const movie = featuredMovies[0];

  const book = () => {
    const slot = showtimes.find((s) => s.id === showtime);
    Alert.alert('Đặt vé', slot ? `${movie.title} ${movie.subtitle.replace(/ /g, '')} · ${slot.time}` : 'Vui lòng chọn suất chiếu');
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {tab === 'discover' ? (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Header city="TP. Hồ Chí Minh" />
          <Discover category={category} onCategoryChange={setCategory} query={query} onQueryChange={setQuery} />
          <FeaturedMovie movie={movie} slide={0} slideCount={carouselSize} onBook={book} onTrailer={() => {}} />
          <Showtimes
            month="Tháng 12"
            days={scheduleDays}
            selectedDay={day}
            onSelectDay={setDay}
            cinema={cinema}
            showtimes={showtimes}
            selectedShowtime={showtime}
            onSelectShowtime={setShowtime}
          />
        </ScrollView>
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Sắp ra mắt</Text>
        </View>
      )}
      <BottomNav active={tab} onChange={setTab} bottomInset={insets.bottom} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 8 },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  placeholderText: { color: colors.textMuted, fontSize: 14, fontWeight: font.medium },
});
