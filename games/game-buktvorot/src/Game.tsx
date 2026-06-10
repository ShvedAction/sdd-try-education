import { GameProvider } from './context/GameContext';
import { GameScreen } from './components/GameScreen/GameScreen';
import type { GameProps } from './types';

export function Game(props: GameProps) {
  return (
    <GameProvider {...props}>
      <GameScreen />
    </GameProvider>
  );
}
