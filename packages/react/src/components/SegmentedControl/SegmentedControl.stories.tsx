import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SegmentedControl } from './SegmentedControl'

const meta = {
  title: 'Navigation/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: {
    segments: ['Day', 'Week', 'Month'],
    defaultSelected: 0,
  },
  argTypes: {
    onChange: { action: 'change' },
  },
} satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const TwoSegments: Story = {
  args: { segments: ['On', 'Off'], defaultSelected: 0 },
}

export const ManySegments: Story = {
  args: { segments: ['All', 'Unread', 'Flagged', 'Drafts', 'Sent'], defaultSelected: 1 },
}

export const Controlled: Story = {
  render: (args) => {
    const [selected, setSelected] = useState(0)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <SegmentedControl {...args} selected={selected} onChange={setSelected} />
        <p className="text-footnote text-secondary">Selected index: {selected}</p>
      </div>
    )
  },
}
