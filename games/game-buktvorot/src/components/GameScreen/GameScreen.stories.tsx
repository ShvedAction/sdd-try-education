import type { Meta, StoryObj } from '@storybook/react';
import {
  CORE_LOOP_FINISH,
  CORE_LOOP_MAZE,
  CORE_LOOP_START,
} from '../../lib/maze/fixtures/coreLoopMaze';
import { INITIAL_QUEUES } from '../../lib/maze/fixtures/coreLoopQueues';
import { WIN_MESSAGE, levelStartMessage } from '../../lib/game/messages';
import { buildInitialQueues } from '../../lib/curriculum/buildInitialQueues';
import { getUnlockedLetters } from '../../lib/curriculum/getUnlockedLetters';
import { deriveLevelSeed } from '../../lib/maze/deriveLevelSeed';
import { generateMaze } from '../../lib/maze/generateMaze';
import { getMinPathLength } from '../../lib/maze/getMinPathLength';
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

const fixtureMaze = {
  grid: CORE_LOOP_MAZE,
  finishPosition: CORE_LOOP_FINISH,
};

const proceduralLevel1 = generateMaze(deriveLevelSeed(42, 1), {
  minPathLength: getMinPathLength(1),
});

const proceduralLevel2 = generateMaze(deriveLevelSeed(42, 2), {
  minPathLength: getMinPathLength(2),
});

export const Idle: Story = {
  render: () => (
    <GameScreenView
      status="idle"
      level={1}
      lives={3}
      position={proceduralLevel1.start}
      grid={proceduralLevel1.grid}
      finishPosition={proceduralLevel1.finish}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Нажми «Старт» или подсвеченную букву на клавиатуре"
      lastPressedChar={null}
      unlockedLetters={getUnlockedLetters(1)}
      onStart={() => {}}
    />
  ),
};

const storyDefaults = {
  lastPressedChar: null as string | null,
  unlockedLetters: getUnlockedLetters(1),
};

const curriculumLevel1Queues = buildInitialQueues(1, 42);
const curriculumLevel5Queues = buildInitialQueues(5, 100);

export const Playing: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="playing"
      level={1}
      lives={3}
      position={{ x: 2, y: 1 }}
      {...fixtureMaze}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Печатай буквы, чтобы двигаться"
    />
  ),
};

export const TwoColumnPlaying: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="playing"
      level={1}
      lives={3}
      position={{ x: 2, y: 1 }}
      {...fixtureMaze}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Двухколоночный layout — лабиринт слева, клавиатура справа"
    />
  ),
  parameters: { viewport: { defaultViewport: 'desktop' } },
};

export const LevelStartOverlay: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="idle"
      level={1}
      lives={3}
      position={proceduralLevel1.start}
      grid={proceduralLevel1.grid}
      finishPosition={proceduralLevel1.finish}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Нажми «Старт» или подсвеченную букву на клавиатуре"
      onStart={() => {}}
    />
  ),
};

export const CurriculumLevel1: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="playing"
      level={1}
      lives={3}
      position={proceduralLevel1.start}
      grid={proceduralLevel1.grid}
      finishPosition={proceduralLevel1.finish}
      queues={curriculumLevel1Queues}
      hints={curriculumLevel1Queues}
      bumpDirection={null}
      message="Уровень 1 — буквы О А Л В"
      unlockedLetters={getUnlockedLetters(1)}
    />
  ),
};

export const CurriculumLevel5: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="playing"
      level={5}
      lives={3}
      position={proceduralLevel1.start}
      grid={proceduralLevel1.grid}
      finishPosition={proceduralLevel1.finish}
      queues={curriculumLevel5Queues}
      hints={curriculumLevel5Queues}
      bumpDirection={null}
      message="Уровень 5 — 12 букв curriculum"
      unlockedLetters={getUnlockedLetters(5)}
    />
  ),
};

export const NarrowViewport: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="playing"
      level={1}
      lives={3}
      position={CORE_LOOP_START}
      {...fixtureMaze}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Узкий экран — колонка"
    />
  ),
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};

export const ProceduralPlaying: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="playing"
      level={1}
      lives={3}
      position={proceduralLevel1.start}
      grid={proceduralLevel1.grid}
      finishPosition={proceduralLevel1.finish}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Процедурный лабиринт — уровень 1"
    />
  ),
};

export const InputBlocked: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="inputBlocked"
      level={1}
      lives={2}
      position={CORE_LOOP_START}
      {...fixtureMaze}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      lastPressedChar="Я"
      message="«Я» — попробуй букву с карты"
    />
  ),
};

export const MoveFeedback: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="playing"
      level={1}
      lives={3}
      position={{ x: 2, y: 1 }}
      {...fixtureMaze}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="«А» → вправо"
    />
  ),
};

export const BumpFeedback: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="playing"
      level={1}
      lives={3}
      position={CORE_LOOP_START}
      {...fixtureMaze}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection="up"
      message="«Ф» — стена вверх"
    />
  ),
};

export const LostEncouragement: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="lost"
      level={1}
      lives={0}
      position={CORE_LOOP_START}
      {...fixtureMaze}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Не сдался — нажми «Попробовать снова»!"
      onRetry={() => {}}
    />
  ),
};

export const LevelComplete: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      status="won"
      level={1}
      lives={2}
      position={CORE_LOOP_FINISH}
      {...fixtureMaze}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message={WIN_MESSAGE}
      onNextLevel={() => {}}
    />
  ),
};

export const WonThenNext: Story = {
  render: () => (
    <GameScreenView
      {...storyDefaults}
      unlockedLetters={getUnlockedLetters(2)}
      status="playing"
      level={2}
      lives={3}
      position={proceduralLevel2.start}
      grid={proceduralLevel2.grid}
      finishPosition={proceduralLevel2.finish}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message={levelStartMessage(2)}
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
