import { fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from '../screens/HomeScreen';

const metrics = { frame: { x: 0, y: 0, width: 402, height: 874 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } };
const renderHome = () =>
  render(
    <SafeAreaProvider initialMetrics={metrics}>
      <HomeScreen />
    </SafeAreaProvider>,
  );

describe('HomeScreen', () => {
  it('renders the Figma content', async () => {
    await renderHome();
    expect(screen.getByText('ciné.')).toBeTruthy();
    expect(screen.getByText('PHÍA BÊN KIA')).toBeTruthy();
    expect(screen.getByText('Chọn suất chiếu')).toBeTruthy();
    expect(screen.getByText('Ciné Landmark 81')).toBeTruthy();
    expect(screen.getAllByText('2D · Phụ đề')).toHaveLength(4);
  });

  it('selects today and 19:45 by default, and changes selection on press', async () => {
    await renderHome();
    expect(screen.getByTestId('day-07')).toBeSelected();
    expect(screen.getByTestId('showtime-1945')).toBeSelected();

    await fireEvent.press(screen.getByTestId('day-09'));
    await fireEvent.press(screen.getByTestId('showtime-2200'));

    expect(screen.getByTestId('day-07')).not.toBeSelected();
    expect(screen.getByTestId('day-09')).toBeSelected();
    expect(screen.getByTestId('showtime-1945')).not.toBeSelected();
    expect(screen.getByTestId('showtime-2200')).toBeSelected();
  });

  it('switches category and bottom tabs', async () => {
    await renderHome();
    await fireEvent.press(screen.getByText('Sắp chiếu'));
    expect(screen.getByRole('tab', { name: 'Sắp chiếu' })).toBeSelected();

    await fireEvent.press(screen.getByRole('tab', { name: 'Vé của tôi' }));
    expect(screen.getByText('Sắp ra mắt')).toBeTruthy();
    expect(screen.queryByText('Chọn suất chiếu')).toBeNull();
  });
});
