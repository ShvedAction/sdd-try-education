import type { Meta, StoryObj } from '@storybook/react';
import { PathWordsPlayground } from './PathWordsPlayground';

const meta: Meta<typeof PathWordsPlayground> = {
  title: 'Tools/PathWordsPlayground',
  component: PathWordsPlayground,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    level: {
      control: { type: 'number', min: 1, max: 20, step: 1 },
      description: 'Номер уровня (пул букв + размер сетки)',
    },
    seed: {
      control: { type: 'number', min: 0, step: 1 },
      description: 'Session seed — детерминизм лабиринта и плана слов',
    },
    viewMode: {
      control: 'radio',
      options: ['fit', 'scroll', 'viewport'],
      description: 'fit — весь лабиринт; scroll — 52px + прокрутка; viewport — как в игре',
    },
  },
};

export default meta;
type Story = StoryObj<typeof PathWordsPlayground>;

export const Playground: Story = {
  args: {
    level: 1,
    seed: 42,
    viewMode: 'fit',
  },
};

export const Level1Seed0: Story = {
  args: { level: 1, seed: 0 },
};

export const Level3Seed77: Story = {
  args: { level: 3, seed: 77 },
};
