import type { Meta, StoryObj } from '@storybook/react';
import { WIN_MESSAGE } from '../../lib/game/messages';
import { emptyLevelSessionStats } from '../../lib/stats/levelSessionStats';
import { LevelCompletePanel } from './LevelCompletePanel';

const meta: Meta<typeof LevelCompletePanel> = {
  title: 'Components/LevelCompletePanel',
  component: LevelCompletePanel,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof LevelCompletePanel>;

const statsDefaults = {
  shortestPath: 10,
  stats: { ...emptyLevelSessionStats(), moves: 10, correctKeys: 10 },
};

export const Default: Story = {
  args: {
    level: 1,
    lives: 5,
    message: WIN_MESSAGE,
    onNextLevel: () => {},
    ...statsDefaults,
  },
};

export const OneLifeLeft: Story = {
  args: {
    level: 1,
    lives: 1,
    message: WIN_MESSAGE,
    onNextLevel: () => {},
    shortestPath: 10,
    stats: {
      ...emptyLevelSessionStats(),
      moves: 14,
      correctKeys: 12,
      wrongKeys: 4,
    },
  },
};
