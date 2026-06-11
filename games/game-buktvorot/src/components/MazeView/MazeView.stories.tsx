import type { Meta, StoryObj } from '@storybook/react';
import { CORE_LOOP_MAZE, CORE_LOOP_START } from '../../lib/maze/fixtures/coreLoopMaze';
import { INITIAL_QUEUES } from '../../lib/maze/fixtures/coreLoopQueues';
import { generateMaze } from '../../lib/maze/generateMaze';
import { MazeView } from './MazeView';

const generated = generateMaze(12345, { minPathLength: 10 });

const meta: Meta<typeof MazeView> = {
  title: 'Components/MazeView',
  component: MazeView,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof MazeView>;

const baseArgs = {
  grid: CORE_LOOP_MAZE,
  position: CORE_LOOP_START,
  hints: INITIAL_QUEUES,
};

export const Playing: Story = { args: baseArgs };

export const GeneratedMaze: Story = {
  args: {
    grid: generated.grid,
    position: generated.start,
    finishPosition: generated.finish,
    hints: INITIAL_QUEUES,
  },
};

export const AtFinish: Story = {
  args: {
    ...baseArgs,
    position: { x: 5, y: 5 },
  },
};

/** Подсказки у стены сверху — не перекрываются клеткой */
export const HintsVisible: Story = {
  args: { ...baseArgs, position: { x: 1, y: 2 } },
};

export const BumpUp: Story = { args: { ...baseArgs, bumpDirection: 'up' as const } };
export const BumpRight: Story = { args: { ...baseArgs, bumpDirection: 'right' as const } };
export const BumpDown: Story = { args: { ...baseArgs, bumpDirection: 'down' as const } };
export const BumpLeft: Story = { args: { ...baseArgs, bumpDirection: 'left' as const } };
