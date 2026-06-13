import type { Meta, StoryObj } from '@storybook/react';
import { emptyLevelSessionStats } from '../../lib/stats/levelSessionStats';
import { LevelStatsPanel } from './LevelStatsPanel';

const meta: Meta<typeof LevelStatsPanel> = {
  title: 'Components/LevelStatsPanel',
  component: LevelStatsPanel,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: 360, background: '#fffbeb', padding: 16, borderRadius: 16 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LevelStatsPanel>;

export const PerfectRun: Story = {
  args: {
    shortestPath: 10,
    stats: { ...emptyLevelSessionStats(), moves: 10, correctKeys: 10 },
  },
};

export const WithErrors: Story = {
  args: {
    shortestPath: 10,
    stats: {
      ...emptyLevelSessionStats(),
      moves: 14,
      correctKeys: 12,
      wrongKeys: 3,
    },
  },
};

export const LongPath: Story = {
  args: {
    shortestPath: 8,
    stats: {
      ...emptyLevelSessionStats(),
      moves: 15,
      correctKeys: 15,
      wrongKeys: 1,
    },
  },
};
