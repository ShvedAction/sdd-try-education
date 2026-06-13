import { useGame } from '../../context/GameContext';
import { GameScreenView } from './GameScreenView';

export function GameScreen() {
  const game = useGame();
  return (
    <GameScreenView
      {...game}
      onStart={game.sendStart}
      onRetry={game.sendRetry}
      onNextLevel={game.sendNextLevel}
      onResetProgress={game.sendResetProgress}
      onDismissBootcamp={game.dismissBootcamp}
    />
  );
}
