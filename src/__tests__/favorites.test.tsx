import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
  waitFor,
} from '@testing-library/react-native';
import { BoxButtons } from '@/components/SwiperCard/components/box-buttons';
import { useFavorites } from '@/hooks/useFavorites';
import { FAVORITES_KEY } from '@/lib/favorites';

describe('useFavorites', () => {
  beforeEach(() => AsyncStorage.clear());

  it('loads saved favorites and persists changes', async () => {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(['saved']));
    const { result } = renderHook(() => useFavorites());

    await waitFor(() => expect(result.current.loaded).toBe(true));
    expect(result.current.isFavorite('saved')).toBe(true);

    act(() => result.current.toggle('new'));
    expect(result.current.favorites).toEqual(['saved', 'new']);
    await waitFor(async () =>
      expect(JSON.parse((await AsyncStorage.getItem(FAVORITES_KEY))!)).toEqual([
        'saved',
        'new',
      ]),
    );
  });
});

describe('BoxButtons', () => {
  it('shows the favorite state and calls the actions', () => {
    const actions = {
      onChangeColor: jest.fn(),
      onChangeFont: jest.fn(),
      onToggleFavorite: jest.fn(),
    };
    const { rerender } = render(<BoxButtons {...actions} isFavorite={false} />);

    fireEvent.press(screen.getByLabelText('Salvar nos favoritos'));
    fireEvent.press(screen.getByText('Mudar Cor'));
    fireEvent.press(screen.getByText('Mudar Fonte'));
    expect(actions.onToggleFavorite).toHaveBeenCalledTimes(1);
    expect(actions.onChangeColor).toHaveBeenCalledTimes(1);
    expect(actions.onChangeFont).toHaveBeenCalledTimes(1);

    rerender(<BoxButtons {...actions} isFavorite />);
    expect(screen.getByLabelText('Remover dos favoritos')).toBeOnTheScreen();
  });
});
