import type { Meta, StoryObj } from '@storybook/react';
import { MazeGeneratorPlayground } from './MazeGeneratorPlayground';

const meta: Meta<typeof MazeGeneratorPlayground> = {
  title: 'Tools/MazeGeneratorPlayground',
  component: MazeGeneratorPlayground,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof MazeGeneratorPlayground>;

export const Playground: Story = {
  args: {
    initialSeed: 12345,
    initialSize: 15,
    initialLevel: 1,
  },
};
