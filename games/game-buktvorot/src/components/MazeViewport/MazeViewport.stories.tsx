import type { Meta, StoryObj } from '@storybook/react';
import { generateLevel } from '../../lib/level/generateLevel';
import { cellHighlightProps } from '../../storybook/cellLettersStoryHelpers';
import { MazeViewport } from './MazeViewport';

const level1 = generateLevel(1, 42);
const level5 = generateLevel(5, 99);

const meta: Meta<typeof MazeViewport> = {
  title: 'Components/MazeViewport',
  component: MazeViewport,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof MazeViewport>;

export const Level1Overflow: Story = {
  args: {
    grid: level1.grid,
    position: level1.start,
    finishPosition: level1.finish,
    ...cellHighlightProps(level1.grid, level1.start, level1.cellLabels),
  },
};

export const FinishOffScreen: Story = {
  args: {
    grid: level1.grid,
    position: { x: 1, y: 1 },
    finishPosition: level1.finish,
    ...cellHighlightProps(level1.grid, { x: 1, y: 1 }, level1.cellLabels),
  },
};

export const Level5Camera: Story = {
  args: {
    grid: level5.grid,
    position: level5.start,
    finishPosition: level5.finish,
    ...cellHighlightProps(level5.grid, level5.start, level5.cellLabels),
  },
};
