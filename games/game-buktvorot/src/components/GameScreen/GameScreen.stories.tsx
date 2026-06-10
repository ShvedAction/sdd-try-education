import type { Meta, StoryObj } from '@storybook/react';
import { CORE_LOOP_START } from '../../lib/maze/fixtures/coreLoopMaze';
import { INITIAL_QUEUES } from '../../lib/maze/fixtures/coreLoopQueues';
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

export const Idle: Story = {
  render: () => (
    <GameScreenView
      status="idle"
      lives={3}
      position={CORE_LOOP_START}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Нажми «Старт» и печатай буквы направлений"
      onStart={() => {}}
    />
  ),
};

export const Playing: Story = {
  render: () => (
    <GameScreenView
      status="playing"
      lives={3}
      position={{ x: 2, y: 1 }}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Печатай буквы, чтобы двигаться"
    />
  ),
};

export const InputBlocked: Story = {
  render: () => (
    <GameScreenView
      status="inputBlocked"
      lives={2}
      position={CORE_LOOP_START}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="«Я» — попробуй букву с карты"
    />
  ),
};

export const MoveFeedback: Story = {
  render: () => (
    <GameScreenView
      status="playing"
      lives={3}
      position={{ x: 2, y: 1 }}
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
      status="playing"
      lives={3}
      position={CORE_LOOP_START}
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
      status="lost"
      lives={0}
      position={CORE_LOOP_START}
      queues={INITIAL_QUEUES}
      hints={INITIAL_QUEUES}
      bumpDirection={null}
      message="Не сдался — нажми «Попробовать снова»!"
      onRetry={() => {}}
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
