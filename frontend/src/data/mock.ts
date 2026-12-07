// Mock data matching the content of the Figma design (no backend in scope).
export type Movie = {
  id: string;
  tagline: string;
  title: string;
  subtitle: string;
  rating: number;
  genre: string;
  durationMin: number;
  ageRating: string;
  hot: boolean;
};

export type ScheduleDay = { id: string; label: string; day: string };
export type Showtime = { id: string; time: string; format: string };

export const featuredMovies: Movie[] = [
  {
    id: 'phia-ben-kia-ngan-ha',
    tagline: 'MỘT HÀNH TRÌNH. VÔ VÀN GIỚI HẠN.',
    title: 'PHÍA BÊN KIA',
    subtitle: 'N G Â N  H À',
    rating: 9.1,
    genre: 'Khoa học viễn tưởng',
    durationMin: 128,
    ageRating: 'T13',
    hot: true,
  },
];

export const carouselSize = 4;

export const scheduleDays: ScheduleDay[] = [
  { id: '07', label: 'Hôm nay', day: '07' },
  { id: '08', label: 'Thứ 3', day: '08' },
  { id: '09', label: 'Thứ 4', day: '09' },
  { id: '10', label: 'Thứ 5', day: '10' },
  { id: '11', label: 'Thứ 6', day: '11' },
];

export const cinema = { name: 'Ciné Landmark 81', distance: '2,4 km' };

export const showtimes: Showtime[] = [
  { id: '1830', time: '18:30', format: '2D · Phụ đề' },
  { id: '1945', time: '19:45', format: '2D · Phụ đề' },
  { id: '2030', time: '20:30', format: '2D · Phụ đề' },
  { id: '2200', time: '22:00', format: '2D · Phụ đề' },
];
