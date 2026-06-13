import type { Meta, StoryObj } from '@storybook/react';
import { SpeedSparkline } from './SpeedSparkline';

const meta: Meta<typeof SpeedSparkline> = {
  title: 'Components/SpeedSparkline',
  component: SpeedSparkline,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: 280, background: '#fffbeb', padding: 16, borderRadius: 16 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SpeedSparkline>;

export const GradualSpeedup: Story = {
  args: {
    entries: Array.from({ length: 20 }, (_, i) => ({
      char: 'о',
      correct: true,
      atMs: i * Math.max(200, 1200 - i * 50),
    })),
  },
};
