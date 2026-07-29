import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Toggle } from './Toggle'

const meta = {
  title: 'Actions/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  args: {
    defaultChecked: false,
    disabled: false,
  },
  argTypes: {
    label: { control: 'text' },
    onChange: { action: 'change' },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Off: Story = { args: { defaultChecked: false } }
export const On: Story = { args: { defaultChecked: true } }

export const WithLabel: Story = {
  args: { label: 'Wi-Fi', defaultChecked: true },
}

export const Disabled: Story = {
  args: { label: 'Airplane Mode', disabled: true },
}

export const DisabledOn: Story = {
  args: { label: 'Bluetooth', disabled: true, defaultChecked: true },
}

/** Controlled usage — the parent owns the state via `checked` + `onChange`. */
export const Controlled: Story = {
  render: (args) => {
    const [on, setOn] = useState(true)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Toggle {...args} label="Low Power Mode" checked={on} onChange={setOn} />
        <span className="text-footnote text-secondary">
          State: {on ? 'on' : 'off'}
        </span>
      </div>
    )
  },
}

export const States: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 220 }}>
      <Toggle {...args} label="Off" defaultChecked={false} />
      <Toggle {...args} label="On" defaultChecked />
      <Toggle {...args} label="Disabled" disabled />
      <Toggle {...args} label="Disabled (on)" disabled defaultChecked />
    </div>
  ),
}
