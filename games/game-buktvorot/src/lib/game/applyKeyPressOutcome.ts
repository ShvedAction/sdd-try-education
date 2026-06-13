import type { GameMachineContext } from '../../machines/gameMachine';
import { getRefillPool } from '../curriculum/getUnlockedLetters';
import { recordCorrectKeyPress, recordWrongKeyPress } from '../stats/recordKeyPress';
import { applyStreakLifeBonus } from './livesConfig';
import { isAtFinish } from './isAtFinish';
import { formatKeyFeedback } from './formatKeyFeedback';
import { resolveCellKeyPress } from './resolveCellKeyPress';
import { WIN_MESSAGE } from './messages';

export type KeyPressOutcomeState = 'playing' | 'inputBlocked' | 'won';

export interface KeyPressOutcome {
  patch: Partial<GameMachineContext>;
  state: KeyPressOutcomeState;
}

function allowedLettersFor(context: GameMachineContext): ReadonlySet<string> {
  return new Set(getRefillPool(context.level));
}

export function applyKeyPressOutcome(
  context: GameMachineContext,
  char: string,
): KeyPressOutcome {
  const allowed = allowedLettersFor(context);
  const result = resolveCellKeyPress(
    char,
    context.position,
    context.grid,
    context.cellLabels,
    allowed,
  );

  if (result.type === 'ignore') {
    return { state: 'playing', patch: {} };
  }

  if (result.type === 'move' && result.target) {
    const newPos = result.target;
    let stats = recordCorrectKeyPress(context.stats, char);
    const bonus = applyStreakLifeBonus(context.lives, stats.correctStreak);
    stats = { ...stats, correctStreak: bonus.streak };

    const movePatch = {
      position: newPos,
      message: formatKeyFeedback(char, 'move'),
      stats,
      lives: bonus.lives,
    };
    if (isAtFinish(newPos, context.finishPosition)) {
      return {
        state: 'won',
        patch: {
          ...movePatch,
          status: 'won',
          message: WIN_MESSAGE,
        },
      };
    }
    return { state: 'playing', patch: movePatch };
  }

  return {
    state: 'inputBlocked',
    patch: {
      lives: context.lives - 1,
      stats: recordWrongKeyPress(context.stats, char),
      message: formatKeyFeedback(char, 'wrong'),
      status: 'inputBlocked',
    },
  };
}
