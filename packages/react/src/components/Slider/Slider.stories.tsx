import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Icon } from '../../lib'
import { Slider } from './Slider'

const meta = {
  title: 'Actions/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: {
    defaultValue: 40,
    min: 0,
    max: 100,
    step: 1,
    disabled: false,
  },
  argTypes: {
    onChange: { action: 'change' },
    leading: { control: false },
    trailing: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Default: Story = { args: { defaultValue: 50 } }

export const WithIcons: Story = {
  args: {
    defaultValue: 60,
    leading: <Icon label="Minimum volume">speaker</Icon>,
    trailing: <Icon label="Maximum volume">speaker.wave.3</Icon>,
  },
}

export const WithLabels: Story = {
  args: {
    defaultValue: 30,
    leading: <span className="text-footnote text-secondary">0</span>,
    trailing: <span className="text-footnote text-secondary">100</span>,
  },
}

export const Stepped: Story = {
  args: { min: 0, max: 10, step: 1, defaultValue: 5 },
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 40 },
}

/** Controlled usage — the parent owns the value via `value` + `onChange`. */
export const Controlled: Story = {
  render: (args) => {
    const [val, setVal] = useState(25)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Slider {...args} value={val} onChange={setVal} />
        <span className="text-footnote text-secondary">Value: {val}</span>
      </div>
    )
  },
}
