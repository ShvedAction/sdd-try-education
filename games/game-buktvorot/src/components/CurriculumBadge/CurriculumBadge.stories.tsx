import type { Meta, StoryObj } from '@storybook/react';
import { getUnlockedLetters } from '../../lib/curriculum/getUnlockedLetters';
import { CurriculumBadge } from './CurriculumBadge';

const meta: Meta<typeof CurriculumBadge> = {
  title: 'Components/CurriculumBadge',
  component: CurriculumBadge,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof CurriculumBadge>;

export const Letters_OALV: Story = {
  args: {
    letters: getUnlockedLetters(1),
    level: 1,
  },
};

export const Letters_10: Story = {
  args: {
    letters: getUnlockedLetters(4),
    level: 4,
  },
};

export const Letters_Full: Story = {
  args: {
    letters: getUnlockedLetters(16),
    level: 16,
  },
};
