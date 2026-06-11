import type { Meta, StoryObj } from '@storybook/react';
import { WIN_MESSAGE } from '../../lib/game/messages';
import { LevelCompletePanel } from './LevelCompletePanel';

const meta: Meta<typeof LevelCompletePanel> = {
  title: 'Components/LevelCompletePanel',
  component: LevelCompletePanel,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof LevelCompletePanel>;

export const Default: Story = {
  args: {
    level: 1,
    lives: 3,
    message: WIN_MESSAGE,
    onNextLevel: () => {},
  },
};

export const OneLifeLeft: Story = {
  args: {
    level: 1,
    lives: 1,
    message: WIN_MESSAGE,
    onNextLevel: () => {},
  },
};
