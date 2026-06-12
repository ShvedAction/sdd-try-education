import type { Meta, StoryObj } from '@storybook/react';
import { SpaceGlyph } from './SpaceGlyph';

const meta: Meta<typeof SpaceGlyph> = {
  title: 'Components/SpaceGlyph',
  component: SpaceGlyph,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof SpaceGlyph>;

export const Default: Story = { args: {} };
export const Highlighted: Story = { args: { highlighted: true } };
