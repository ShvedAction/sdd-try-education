import type { Meta, StoryObj } from '@storybook/react';
import { CORE_LOOP_MAZE, CORE_LOOP_START } from '../../lib/maze/fixtures/coreLoopMaze';
import { CORE_LOOP_LABELS } from '../../lib/maze/fixtures/coreLoopLabels';
import { generateLevel } from '../../lib/level/generateLevel';
import { cellHighlightProps } from '../../storybook/cellLettersStoryHelpers';
import { MazeView } from './MazeView';

const generatedLevel1 = generateLevel(1, 42);
const generatedLevel5 = generateLevel(5, 99);

const meta: Meta<typeof MazeView> = {
  title: 'Components/MazeView',
  component: MazeView,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof MazeView>;

const fixtureHighlights = cellHighlightProps(
  CORE_LOOP_MAZE,
  CORE_LOOP_START,
  CORE_LOOP_LABELS,
);

export const Playing: Story = {
  args: {
    grid: CORE_LOOP_MAZE,
    position: CORE_LOOP_START,
    ...fixtureHighlights,
  },
};

export const GeneratedMaze: Story = {
  args: {
    grid: generatedLevel1.grid,
    position: generatedLevel1.start,
    finishPosition: generatedLevel1.finish,
    ...cellHighlightProps(generatedLevel1.grid, generatedLevel1.start, generatedLevel1.cellLabels),
  },
};

export const CellLettersLevel1: Story = {
  args: {
    grid: generatedLevel1.grid,
    position: generatedLevel1.start,
    finishPosition: generatedLevel1.finish,
    ...cellHighlightProps(generatedLevel1.grid, generatedLevel1.start, generatedLevel1.cellLabels),
  },
};

export const CellLettersLevel5: Story = {
  args: {
    grid: generatedLevel5.grid,
    position: generatedLevel5.start,
    finishPosition: generatedLevel5.finish,
    ...cellHighlightProps(generatedLevel5.grid, generatedLevel5.start, generatedLevel5.cellLabels),
  },
};

export const CellLettersWithSpace: Story = {
  args: {
    grid: CORE_LOOP_MAZE,
    position: { x: 2, y: 1 },
    ...cellHighlightProps(CORE_LOOP_MAZE, { x: 2, y: 1 }, CORE_LOOP_LABELS),
  },
};

export const AtFinish: Story = {
  args: {
    grid: CORE_LOOP_MAZE,
    position: { x: 5, y: 5 },
    ...cellHighlightProps(CORE_LOOP_MAZE, { x: 5, y: 5 }, CORE_LOOP_LABELS),
  },
};
