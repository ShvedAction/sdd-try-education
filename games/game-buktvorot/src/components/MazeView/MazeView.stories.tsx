import type { Meta, StoryObj } from '@storybook/react';
import { MazeView } from './MazeView';

const hints = {
  up: ['Ф', 'В', 'Ф'],
  down: ['Д', 'Ж', 'Д'],
  left: ['Ы', 'П', 'Р'],
  right: ['А', 'О', 'Л'],
};

const meta: Meta<typeof MazeView> = {
  title: 'Components/MazeView',
  component: MazeView,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof MazeView>;

export const Playing: Story = { args: { hints } };
export const BumpWall: Story = { args: { hints, bumpDirection: 'right' } };
