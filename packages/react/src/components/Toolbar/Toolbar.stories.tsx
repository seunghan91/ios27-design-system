import type { Meta, StoryObj } from '@storybook/react'
import { Toolbar } from './Toolbar'
import { Button } from '../Button'

const meta = {
  title: 'Navigation/Toolbar',
  component: Toolbar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Library',
    largeTitle: false,
    scrollY: 0,
  },
  argTypes: {
    scrollY: { control: { type: 'range', min: 0, max: 120, step: 1 } },
    largeTitle: { control: 'boolean' },
  },
} satisfies Meta<typeof Toolbar>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Plain: Story = {
  args: { title: 'Settings' },
}

export const WithActions: Story = {
  args: {
    title: 'Inbox',
    leading: <Button variant="plain">Back</Button>,
    trailing: <Button variant="plain">Edit</Button>,
  },
}

export const LargeTitle: Story = {
  args: {
    title: 'Library',
    largeTitle: true,
    trailing: <Button variant="plain">Select</Button>,
  },
}

export const LargeTitleCollapsed: Story = {
  name: 'Large Title (collapsed by scroll)',
  args: {
    title: 'Library',
    largeTitle: true,
    scrollY: 80,
    trailing: <Button variant="plain">Select</Button>,
  },
}
