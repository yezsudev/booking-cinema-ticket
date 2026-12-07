// Design tokens taken from the Figma frame "Ciné • Đặt vé xem phim" (node 3:2).
export const colors = {
  background: '#0C0E12',
  surface: '#1A1D25',
  surfaceAlt: '#20232C',
  navBar: '#12151C',
  showtime: '#14171E',
  showtimeBorder: '#343740',
  showtimeSelected: '#35251F',
  showtimeSelectedText: '#FF9B72',
  primary: '#FF7B45',
  onPrimary: '#16171C',
  text: '#F6F5F3',
  textSoft: '#E2E2E6',
  textMuted: '#92959F',
  textSecondary: '#A0A3AD',
  star: '#FFBC65',
  dot: '#393D47',
  badgeDark: '#11151E',
} as const;

export const font = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const spacing = { screen: 24 } as const;
