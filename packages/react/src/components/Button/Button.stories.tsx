import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta = {
  title: 'Actions/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Button',
    variant: 'filled',
    size: 'medium',
    disabled: false,
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['filled', 'gray', 'tinted', 'plain', 'liquid-glass'],
    },
    size: {
      control: 'inline-radio',
      options: ['small', 'medium', 'large'],
    },
    onClick: { action: 'click' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Filled: Story = { args: { variant: 'filled', children: 'Filled' } }
export const Gray: Story = { args: { variant: 'gray', children: 'Gray' } }
export const Tinted: Story = { args: { variant: 'tinted', children: 'Tinted' } }
export const Plain: Story = { args: { variant: 'plain', children: 'Plain' } }
export const LiquidGlass: Story = {
  args: { variant: 'liquid-glass', children: 'Liquid Glass' },
}

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button {...args} variant="filled">Filled</Button>
      <Button {...args} variant="gray">Gray</Button>
      <Button {...args} variant="tinted">Tinted</Button>
      <Button {...args} variant="plain">Plain</Button>
      <Button {...args} variant="liquid-glass">Liquid Glass</Button>
    </div>
  ),
}

export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button {...args} size="small">Small</Button>
      <Button {...args} size="medium">Medium</Button>
      <Button {...args} size="large">Large</Button>
    </div>
  ),
}

export const Disabled: Story = { args: { disabled: true, children: 'Disabled' } }
