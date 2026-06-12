import type { Meta, StoryObj } from '@storybook/react';
import { SPACE_CHAR } from '../../lib/curriculum/curriculumOrder';
import { getUnlockedLetters } from '../../lib/curriculum/getUnlockedLetters';
import { KeyboardMap } from './KeyboardMap';

const meta: Meta<typeof KeyboardMap> = {
  title: 'Components/KeyboardMap',
  component: KeyboardMap,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof KeyboardMap>;

export const NeighborLetters: Story = {
  args: {
    highlightChars: ['О', 'А'],
    unlockedLetters: getUnlockedLetters(1),
  },
};

export const NeighborWithSpace: Story = {
  args: {
    highlightChars: [SPACE_CHAR],
    highlightSpace: true,
    unlockedLetters: getUnlockedLetters(1),
  },
};

export const WrongKeyFlash: Story = {
  args: {
    highlightChars: ['О', 'Л'],
    wrongKeyChar: 'Я',
    unlockedLetters: getUnlockedLetters(1),
  },
};

export const InputBlocked: Story = {
  args: {
    highlightChars: ['А', 'В'],
    inputBlocked: true,
    unlockedLetters: getUnlockedLetters(1),
  },
};
