import type { Meta, StoryObj } from '@storybook/react';
import { buildInitialQueues } from '../../lib/curriculum/buildInitialQueues';
import { getUnlockedLetters } from '../../lib/curriculum/getUnlockedLetters';
import { INITIAL_QUEUES } from '../../lib/maze/fixtures/coreLoopQueues';
import { KeyboardMap } from './KeyboardMap';

const meta: Meta<typeof KeyboardMap> = {
  title: 'Components/KeyboardMap',
  component: KeyboardMap,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof KeyboardMap>;

export const Default: Story = {
  args: { hints: INITIAL_QUEUES },
};

export const HeadsHighlighted: Story = {
  args: { hints: INITIAL_QUEUES },
};

export const WrongKeyFlash: Story = {
  args: {
    hints: INITIAL_QUEUES,
    wrongKeyChar: 'Я',
    inputBlocked: true,
  },
};

export const InputBlocked: Story = {
  args: {
    hints: INITIAL_QUEUES,
    inputBlocked: true,
  },
};

const curriculumQueuesL1 = buildInitialQueues(1, 42);

export const CurriculumLevel1: Story = {
  args: {
    hints: curriculumQueuesL1,
    unlockedLetters: getUnlockedLetters(1),
  },
};
