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

export const Letters_OALV_Space: Story = {
  args: {
    letters: getUnlockedLetters(1),
    level: 1,
  },
};

export const Letters_OALV: Story = Letters_OALV_Space;

export const Letters_11: Story = {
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
