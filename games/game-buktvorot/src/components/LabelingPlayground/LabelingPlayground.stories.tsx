import type { Meta, StoryObj } from '@storybook/react';
import { LabelingPlayground } from './LabelingPlayground';

const meta: Meta<typeof LabelingPlayground> = {
  title: 'Tools/LabelingPlayground',
  component: LabelingPlayground,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    level: { control: { type: 'number', min: 1, max: 20 } },
    seed: { control: { type: 'number', min: 0 } },
    viewMode: {
      control: 'radio',
      options: ['fit', 'scroll', 'viewport'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof LabelingPlayground>;

export const Playground: Story = {
  args: { level: 1, seed: 42, viewMode: 'fit' },
};
