import type { Meta, StoryObj } from '@storybook/react';
import { INITIAL_QUEUES } from '../../lib/maze/fixtures/coreLoopQueues';
import { ControlMap } from './ControlMap';

const meta: Meta<typeof ControlMap> = {
  title: 'Components/ControlMap',
  component: ControlMap,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof ControlMap>;

export const Default: Story = { args: { queues: INITIAL_QUEUES } };
export const InputBlocked: Story = {
  args: { queues: INITIAL_QUEUES, inputBlocked: true },
};
