import type { Meta, StoryObj } from '@storybook/react';
import { TypingSpeedIndicator } from './TypingSpeedIndicator';

const meta: Meta<typeof TypingSpeedIndicator> = {
  title: 'Components/TypingSpeedIndicator',
  component: TypingSpeedIndicator,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof TypingSpeedIndicator>;

export const Rolling: Story = {
  args: {
    entries: Array.from({ length: 12 }, (_, i) => ({
      char: 'а',
      correct: i % 4 !== 3,
      atMs: i * 500,
    })),
  },
};

export const TooFew: Story = {
  args: {
    entries: [{ char: 'а', correct: true, atMs: 0 }],
  },
};
