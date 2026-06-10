import type { Meta, StoryObj } from '@storybook/react';
import { GameProvider } from '../../context/GameContext';
import { GameScreen } from './GameScreen';

const meta: Meta<typeof GameScreen> = {
  title: 'Screens/GameScreen',
  component: GameScreen,
  decorators: [
    (Story) => (
      <GameProvider>
        <Story />
      </GameProvider>
    ),
  ],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof GameScreen>;

export const Idle: Story = {};
