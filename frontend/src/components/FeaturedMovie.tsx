import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import type { Movie } from '../data/mock';
import { colors, font, spacing } from '../theme/tokens';

type Props = {
  movie: Movie;
  slide: number;
  slideCount: number;
  onBook: () => void;
  onTrailer: () => void;
};

const keyArt = require('../../assets/figma/key-art.jpg');

export function FeaturedMovie({ movie, slide, slideCount, onBook, onTrailer }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.art}>
        <Image source={keyArt} style={styles.artImage} resizeMode="cover" accessibilityIgnoresInvertColors />
        <Svg style={StyleSheet.absoluteFill} preserveAspectRatio="none" viewBox="0 0 1 1">
          <Defs>
            <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#05080D" stopOpacity={0} />
              <Stop offset="1" stopColor="#05080D" stopOpacity={0.9} />
            </LinearGradient>
          </Defs>
          <Rect width="1" height="1" fill="url(#fade)" />
        </Svg>
        <View style={styles.badges}>
          {movie.hot ? (
            <View style={styles.hot}>
              <Text style={styles.hotText}>PHIM HOT</Text>
            </View>
          ) : (
            <View />
          )}
          <View style={styles.age}>
            <Text style={styles.ageText}>{movie.ageRating}</Text>
          </View>
        </View>
        <View style={styles.titleBlock}>
          <Text style={styles.tagline}>{movie.tagline}</Text>
          <Text style={styles.title}>{movie.title}</Text>
          <Text style={styles.subtitle}>{movie.subtitle}</Text>
        </View>
      </View>

      <View style={styles.meta}>
        <Text style={styles.star}>★</Text>
        <Text style={styles.rating}>{movie.rating.toFixed(1)}</Text>
        <Text style={styles.metaText}>
          ·  {movie.genre}  ·  {movie.durationMin} phút
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.book} onPress={onBook} accessibilityRole="button" accessibilityLabel="Đặt vé ngay">
          <Text style={styles.bookText}>Đặt vé ngay</Text>
          <Text style={styles.bookArrow}>→</Text>
        </Pressable>
        <Pressable style={styles.trailer} onPress={onTrailer} accessibilityRole="button" accessibilityLabel="Xem trailer">
          <Text style={styles.trailerIcon}>▷</Text>
          <Text style={styles.trailerText}>Trailer</Text>
        </Pressable>
      </View>

      <View style={styles.dots} accessibilityLabel={`Phim ${slide + 1} trên ${slideCount}`}>
        {Array.from({ length: slideCount }, (_, i) => (
          <View key={i} style={[styles.dot, i === slide ? styles.dotActive : null]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { height: 392, paddingVertical: 12, paddingHorizontal: spacing.screen, justifyContent: 'space-between' },
  art: { height: 240, borderRadius: 20, overflow: 'hidden', paddingTop: 14, paddingHorizontal: 16, paddingBottom: 18, justifyContent: 'space-between' },
  artImage: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  badges: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hot: { backgroundColor: colors.primary, borderRadius: 6, paddingVertical: 5, paddingHorizontal: 8 },
  hotText: { color: '#151515', fontSize: 9, fontWeight: font.bold },
  age: { backgroundColor: colors.badgeDark, borderRadius: 5, paddingVertical: 4, paddingHorizontal: 6 },
  ageText: { color: colors.text, fontSize: 10, fontWeight: font.semibold },
  titleBlock: { gap: 5 },
  tagline: { color: '#D7D8DB', fontSize: 8, fontWeight: font.semibold },
  title: { color: colors.text, fontSize: 27, fontWeight: font.bold },
  subtitle: { color: colors.text, fontSize: 16, fontWeight: font.medium },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  star: { color: colors.star, fontSize: 14, fontWeight: font.bold },
  rating: { color: colors.text, fontSize: 12, fontWeight: font.semibold },
  metaText: { color: colors.textSecondary, fontSize: 11 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  book: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    backgroundColor: colors.primary,
    borderRadius: 12,
  },
  bookText: { color: colors.onPrimary, fontSize: 14, fontWeight: font.bold },
  bookArrow: { color: colors.onPrimary, fontSize: 18, fontWeight: font.medium },
  trailer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
  },
  trailerIcon: { color: colors.text, fontSize: 16 },
  trailerText: { color: colors.text, fontSize: 12, fontWeight: font.medium },
  dots: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5 },
  dot: { width: 5, height: 4, borderRadius: 2, backgroundColor: colors.dot },
  dotActive: { width: 18, backgroundColor: colors.primary },
});
