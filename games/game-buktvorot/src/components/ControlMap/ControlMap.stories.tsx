import type { Meta, StoryObj } from '@storybook/react';
import { INITIAL_QUEUES } from '../../lib/maze/fixtures/coreLoopQueues';
import { ControlMap } from './ControlMap';

const meta: Meta<typeof ControlMap> = {
  title: 'Components/ControlMap',
  component: ControlMap,
  parameters: { layout: 'centered', docs: { description: { component: 'Deprecated — legacy queue UI (spec 001).' } } },
};

export default meta;
type Story = StoryObj<typeof ControlMap>;

export const Default: Story = { args: { queues: INITIAL_QUEUES } };

export const HeadHighlighted: Story = {
  args: {
    queues: {
      up: ['Ф', 'В', 'Е'],
      down: ['Д', 'Ж', 'Н'],
      left: ['Ы', 'П', 'Ч'],
      right: ['А', 'О', 'Х'],
    },
  },
};

export const InputBlocked: Story = {
  args: { queues: INITIAL_QUEUES, inputBlocked: true },
};
