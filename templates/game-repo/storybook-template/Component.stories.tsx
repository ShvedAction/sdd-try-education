import type { Meta, StoryObj } from '@storybook/react';
import { ExampleComponent } from '../src/components/ExampleComponent';

/**
 * Story template: one story = one UI state.
 * Copy per component; list required states in spec.md.
 */
const meta: Meta<typeof ExampleComponent> = {
  title: 'Components/ExampleComponent',
  component: ExampleComponent,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof ExampleComponent>;

export const Default: Story = {
  args: {},
};

export const Loading: Story = {
  args: { isLoading: true },
};

export const Success: Story = {
  args: { state: 'success' },
};

export const Encouragement: Story = {
  args: { state: 'retry' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
