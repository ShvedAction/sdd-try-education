import type { Meta, StoryObj } from '@storybook/react';
import { SPACE_CHAR } from '../../lib/curriculum/curriculumOrder';
import { BootcampOverlay } from './BootcampOverlay';

const meta: Meta<typeof BootcampOverlay> = {
  title: 'Components/BootcampOverlay',
  component: BootcampOverlay,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof BootcampOverlay>;

export const Default: Story = {
  args: {
    highlightChars: ['О', 'А'],
    highlightSpace: false,
    onDismiss: () => {},
  },
};

export const SpaceStep: Story = {
  args: {
    highlightChars: ['Л', 'В'],
    highlightSpace: true,
    onDismiss: () => {},
  },
  render: (args) => {
    return <BootcampOverlay {...args} highlightChars={[SPACE_CHAR]} highlightSpace />;
  },
};
