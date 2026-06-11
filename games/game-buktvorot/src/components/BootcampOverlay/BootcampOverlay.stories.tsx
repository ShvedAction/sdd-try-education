import type { Meta, StoryObj } from '@storybook/react';
import { INITIAL_QUEUES } from '../../lib/maze/fixtures/coreLoopQueues';
import { BootcampOverlay } from './BootcampOverlay';

const meta: Meta<typeof BootcampOverlay> = {
  title: 'Components/BootcampOverlay',
  component: BootcampOverlay,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof BootcampOverlay>;

export const Step1: Story = {
  args: {
    hints: INITIAL_QUEUES,
    onDismiss: () => {},
  },
};
