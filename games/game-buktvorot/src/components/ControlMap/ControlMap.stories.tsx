import type { Meta, StoryObj } from '@storybook/react';
import { ControlMap } from './ControlMap';

const sampleQueues = {
  up: ['Ф', 'В', 'Ф'],
  down: ['Д', 'Ж', 'Д'],
  left: ['Ы', 'П', 'Р'],
  right: ['А', 'О', 'Л'],
};

const meta: Meta<typeof ControlMap> = {
  title: 'Components/ControlMap',
  component: ControlMap,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof ControlMap>;

export const Default: Story = { args: { queues: sampleQueues } };
export const InputBlocked: Story = {
  args: { queues: sampleQueues, inputBlocked: true },
};
