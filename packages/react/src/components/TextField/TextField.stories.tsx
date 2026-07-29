import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { TextField } from './TextField'

const meta = {
  title: 'Forms/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    type: 'email',
    disabled: false,
    clearable: true,
  },
  argTypes: {
    type: {
      control: 'inline-radio',
      options: ['text', 'email', 'password', 'number', 'search'],
    },
    onChange: { action: 'change' },
  },
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithLabel: Story = {
  args: { label: 'Full name', type: 'text', placeholder: 'Jane Appleseed' },
}

export const NoLabel: Story = {
  args: { label: undefined, placeholder: 'No label' },
}

export const Password: Story = {
  args: { label: 'Password', type: 'password', placeholder: '••••••••', clearable: false },
}

export const Disabled: Story = {
  args: { label: 'Disabled', disabled: true, defaultValue: 'Locked', clearable: true },
}

/** Controlled usage with a Clear button that refocuses the input. */
export const Clearable: Story = {
  render: (args) => {
    const [value, setValue] = useState('Clear me')
    return <TextField {...args} value={value} onChange={setValue} clearable />
  },
  args: { label: 'Search', type: 'search' },
}

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 280 }}>
      <TextField label="Text" type="text" placeholder="Text" clearable />
      <TextField label="Email" type="email" placeholder="you@example.com" clearable />
      <TextField label="Password" type="password" placeholder="Password" />
      <TextField label="Number" type="number" placeholder="0" clearable />
      <TextField label="Search" type="search" placeholder="Search" clearable />
    </div>
  ),
}
