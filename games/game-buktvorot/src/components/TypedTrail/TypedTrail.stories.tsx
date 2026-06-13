import type { Meta, StoryObj } from '@storybook/react';
import type { TypedEntry } from '../../lib/stats/levelSessionStats';
import { TypedTrail } from './TypedTrail';

const meta: Meta<typeof TypedTrail> = {
  title: 'Components/TypedTrail',
  component: TypedTrail,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof TypedTrail>;

const mixed: TypedEntry[] = [
  { char: 'О', correct: true, atMs: 1 },
  { char: 'А', correct: true, atMs: 2 },
  { char: 'Я', correct: false, atMs: 3 },
  { char: 'Л', correct: true, atMs: 4 },
  { char: ' ', correct: true, atMs: 5 },
];

export const Empty: Story = { args: { entries: [] } };

export const MixedCorrectWrong: Story = { args: { entries: mixed } };

export const LongTrail: Story = {
  args: {
    entries: Array.from({ length: 24 }, (_, i) => ({
      char: i % 5 === 0 ? 'Я' : 'А',
      correct: i % 5 !== 0,
      atMs: i,
    })),
  },
};
