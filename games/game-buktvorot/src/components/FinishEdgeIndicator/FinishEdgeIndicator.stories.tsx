import type { Meta, StoryObj } from '@storybook/react';
import { FinishEdgeIndicator } from './FinishEdgeIndicator';

const meta: Meta<typeof FinishEdgeIndicator> = {
  title: 'Components/FinishEdgeIndicator',
  component: FinishEdgeIndicator,
  decorators: [
    (Story) => (
      <div
        style={{
          position: 'relative',
          width: 320,
          height: 240,
          border: '2px solid #cbd5e1',
          borderRadius: 12,
          background: '#f8fafc',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FinishEdgeIndicator>;

export const East: Story = {
  args: { x: 300, y: 120, rotationDeg: 0, ariaLabel: 'Финиш справа' },
};

export const NorthEast: Story = {
  args: { x: 280, y: 40, rotationDeg: 45, ariaLabel: 'Финиш справа вверху' },
};
