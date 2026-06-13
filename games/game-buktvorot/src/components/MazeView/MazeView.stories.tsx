import type { Meta, StoryObj } from '@storybook/react';
import { CORE_LOOP_MAZE, CORE_LOOP_FINISH, CORE_LOOP_START } from '../../lib/maze/fixtures/coreLoopMaze';
import { CORE_LOOP_LABELS } from '../../lib/maze/fixtures/coreLoopLabels';
import { generateLevel } from '../../lib/level/generateLevel';
import { cellHighlightProps } from '../../storybook/cellLettersStoryHelpers';
import { MazeViewport } from '../MazeViewport/MazeViewport';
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
  render: () => (
    <MazeViewport
      grid={CORE_LOOP_MAZE}
      position={CORE_LOOP_START}
      finishPosition={CORE_LOOP_FINISH}
      {...fixtureHighlights}
    />
  ),
};

export const GeneratedMaze: Story = {
  render: () => (
    <MazeViewport
      grid={generatedLevel1.grid}
      position={generatedLevel1.start}
      finishPosition={generatedLevel1.finish}
      {...cellHighlightProps(generatedLevel1.grid, generatedLevel1.start, generatedLevel1.cellLabels)}
    />
  ),
};

export const CellLettersLevel1: Story = GeneratedMaze;

export const CellLettersLevel5: Story = {
  render: () => (
    <MazeViewport
      grid={generatedLevel5.grid}
      position={generatedLevel5.start}
      finishPosition={generatedLevel5.finish}
      {...cellHighlightProps(generatedLevel5.grid, generatedLevel5.start, generatedLevel5.cellLabels)}
    />
  ),
};

export const CellLettersWithSpace: Story = {
  render: () => (
    <MazeViewport
      grid={CORE_LOOP_MAZE}
      position={{ x: 2, y: 1 }}
      finishPosition={CORE_LOOP_FINISH}
      {...cellHighlightProps(CORE_LOOP_MAZE, { x: 2, y: 1 }, CORE_LOOP_LABELS)}
    />
  ),
};

export const AtFinish: Story = {
  render: () => (
    <MazeViewport
      grid={CORE_LOOP_MAZE}
      position={CORE_LOOP_FINISH}
      finishPosition={CORE_LOOP_FINISH}
      {...cellHighlightProps(CORE_LOOP_MAZE, CORE_LOOP_FINISH, CORE_LOOP_LABELS)}
    />
  ),
};
