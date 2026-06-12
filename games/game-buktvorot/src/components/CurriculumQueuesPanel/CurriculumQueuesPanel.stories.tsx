import type { Meta, StoryObj } from '@storybook/react';
import { CurriculumQueuesPanel } from './CurriculumQueuesPanel';

const meta: Meta<typeof CurriculumQueuesPanel> = {
  title: 'Tools/CurriculumQueuesPanel',
  component: CurriculumQueuesPanel,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof CurriculumQueuesPanel>;

export const Level1: Story = {
  args: { level: 1, seed: 42 },
};

export const Level2: Story = {
  args: { level: 2, seed: 42 },
};

export const Level5: Story = {
  args: { level: 5, seed: 100 },
};

export const Level10: Story = {
  args: { level: 10, seed: 777 },
};
