import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { GameStatus } from '../../types';
import {
  CORE_LOOP_FINISH,
  CORE_LOOP_MAZE,
  CORE_LOOP_START,
} from '../../lib/maze/fixtures/coreLoopMaze';
import { CORE_LOOP_LABELS } from '../../lib/maze/fixtures/coreLoopLabels';
import { WIN_MESSAGE, levelStartMessage } from '../../lib/game/messages';
import { getUnlockedLetters } from '../../lib/curriculum/getUnlockedLetters';
import { MAX_LIVES } from '../../lib/game/livesConfig';
import { generateLevel } from '../../lib/level/generateLevel';
import { emptyLevelSessionStats } from '../../lib/stats/levelSessionStats';
import { cellHighlightProps } from '../../storybook/cellLettersStoryHelpers';
import { GameProvider } from '../../context/GameContext';
import { GameScreen } from './GameScreen';
import { GameScreenView } from './GameScreenView';

const meta: Meta<typeof GameScreen> = {
  title: 'Screens/GameScreen',
  component: GameScreen,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof GameScreen>;

const proceduralLevel1 = generateLevel(1, 42);
const proceduralLevel2 = generateLevel(2, 42);

const fixtureMaze = {
  grid: CORE_LOOP_MAZE,
  finishPosition: CORE_LOOP_FINISH,
};

const storyDefaults = {
  lastPressedChar: null as string | null,
  unlockedLetters: getUnlockedLetters(1),
  stats: emptyLevelSessionStats(),
  shortestPath: 12,
};

function viewProps(
  overrides: Partial<ComponentProps<typeof GameScreenView>> & {
    status: GameStatus;
    level: number;
    lives: number;
    position: { x: number; y: number };
    message: string;
    grid?: typeof CORE_LOOP_MAZE;
    cellLabels?: typeof CORE_LOOP_LABELS;
  },
): ComponentProps<typeof GameScreenView> {
  const grid = overrides.grid ?? CORE_LOOP_MAZE;
  const position = overrides.position;
  const cellLabels = overrides.cellLabels ?? CORE_LOOP_LABELS;
  return {
    ...storyDefaults,
    ...fixtureMaze,
    ...cellHighlightProps(grid, position, cellLabels),
    ...overrides,
    grid,
    position,
    cellLabels,
  };
}

export const Idle: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'idle',
        level: 1,
        lives: MAX_LIVES,
        position: proceduralLevel1.start,
        grid: proceduralLevel1.grid,
        finishPosition: proceduralLevel1.finish,
        cellLabels: proceduralLevel1.cellLabels,
        message: 'Нажми «Старт» или букву на соседней клетке',
        onStart: () => {},
      })}
    />
  ),
};

export const Playing: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'playing',
        level: 1,
        lives: MAX_LIVES,
        position: { x: 2, y: 1 },
        message: 'Печатай буквы соседних клеток',
      })}
    />
  ),
};

export const TwoColumnPlaying: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'playing',
        level: 1,
        lives: MAX_LIVES,
        position: { x: 2, y: 1 },
        message: 'Двухколоночный layout — лабиринт слева, клавиатура справа',
      })}
    />
  ),
  parameters: { viewport: { defaultViewport: 'desktop' } },
};

export const CellLettersPlaying: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'playing',
        level: 1,
        lives: MAX_LIVES,
        position: proceduralLevel1.start,
        grid: proceduralLevel1.grid,
        finishPosition: proceduralLevel1.finish,
        cellLabels: proceduralLevel1.cellLabels,
        message: 'Буквы на всех клетках поля',
      })}
    />
  ),
};

export const CellLettersLevel1: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'playing',
        level: 1,
        lives: MAX_LIVES,
        position: proceduralLevel1.start,
        grid: proceduralLevel1.grid,
        finishPosition: proceduralLevel1.finish,
        cellLabels: proceduralLevel1.cellLabels,
        message: 'Уровень 1 — О А Л В + пробел',
        unlockedLetters: getUnlockedLetters(1),
      })}
    />
  ),
};

export const LevelStartOverlay: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'idle',
        level: 1,
        lives: MAX_LIVES,
        position: proceduralLevel1.start,
        grid: proceduralLevel1.grid,
        finishPosition: proceduralLevel1.finish,
        cellLabels: proceduralLevel1.cellLabels,
        message: 'Нажми «Старт» или букву на соседней клетке',
        onStart: () => {},
      })}
    />
  ),
};

export const NarrowViewport: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'playing',
        level: 1,
        lives: MAX_LIVES,
        position: CORE_LOOP_START,
        message: 'Узкий экран — колонка',
      })}
    />
  ),
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};

export const ProceduralPlaying: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'playing',
        level: 1,
        lives: MAX_LIVES,
        position: proceduralLevel1.start,
        grid: proceduralLevel1.grid,
        finishPosition: proceduralLevel1.finish,
        cellLabels: proceduralLevel1.cellLabels,
        message: 'Процедурный лабиринт — уровень 1',
      })}
    />
  ),
};

export const InputBlocked: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'inputBlocked',
        level: 1,
        lives: 2,
        position: CORE_LOOP_START,
        lastPressedChar: 'Я',
        message: '«Я» — попробуй букву на соседней клетке',
      })}
    />
  ),
};

export const MoveFeedback: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'playing',
        level: 1,
        lives: MAX_LIVES,
        position: { x: 2, y: 1 },
        message: '«А» — шаг',
      })}
    />
  ),
};

export const LostEncouragement: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'lost',
        level: 1,
        lives: 0,
        position: CORE_LOOP_START,
        message: 'Не сдался — нажми «Попробовать снова»!',
        onRetry: () => {},
      })}
    />
  ),
};

export const LevelComplete: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'won',
        level: 1,
        lives: 4,
        position: CORE_LOOP_FINISH,
        message: WIN_MESSAGE,
        onNextLevel: () => {},
        shortestPath: 10,
        stats: {
          ...emptyLevelSessionStats(),
          moves: 10,
          correctKeys: 10,
        },
      })}
    />
  ),
};

export const LevelCompleteWithStats: Story = LevelComplete;

export const TypedTrailPlaying: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        status: 'playing',
        level: 1,
        lives: MAX_LIVES,
        position: { x: 2, y: 1 },
        message: 'Печатай буквы соседних клеток',
        stats: {
          ...emptyLevelSessionStats(),
          moves: 3,
          correctKeys: 2,
          wrongKeys: 1,
          typedLog: [
            { char: 'О', correct: true, atMs: 1 },
            { char: 'А', correct: true, atMs: 2 },
            { char: 'Я', correct: false, atMs: 3 },
          ],
        },
      })}
    />
  ),
};

export const WonThenNext: Story = {
  render: () => (
    <GameScreenView
      {...viewProps({
        unlockedLetters: getUnlockedLetters(2),
        status: 'playing',
        level: 2,
        lives: MAX_LIVES,
        position: proceduralLevel2.start,
        grid: proceduralLevel2.grid,
        finishPosition: proceduralLevel2.finish,
        cellLabels: proceduralLevel2.cellLabels,
        message: levelStartMessage(2),
      })}
    />
  ),
};

export const LiveWithMachine: Story = {
  decorators: [
    (Story) => (
      <GameProvider>
        <Story />
      </GameProvider>
    ),
  ],
  render: () => <GameScreen />,
};
