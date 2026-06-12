import type { Meta, StoryObj } from '@storybook/react';
import { LabelingPlayground } from './LabelingPlayground';

const meta: Meta<typeof LabelingPlayground> = {
  title: 'Tools/LabelingPlayground',
  component: LabelingPlayground,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof LabelingPlayground>;

export const Playground: Story = {};
