import type { Meta, StoryObj } from '@storybook/react';
import { LivesIndicator } from './LivesIndicator';

const meta: Meta<typeof LivesIndicator> = {
  title: 'Components/LivesIndicator',
  component: LivesIndicator,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof LivesIndicator>;

export const Lives5: Story = { args: { lives: 5 } };

export const Lives3: Story = { args: { lives: 3 } };
export const Lives2: Story = { args: { lives: 2 } };
export const Lives1: Story = { args: { lives: 1 } };
export const Lives0: Story = { args: { lives: 0 } };
