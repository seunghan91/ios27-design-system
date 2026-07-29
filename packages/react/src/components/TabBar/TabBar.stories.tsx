import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { TabBar, type TabBarItem } from './TabBar'

const items: TabBarItem[] = [
  { id: 'today', label: 'Today', icon: '􀉉' },
  { id: 'games', label: 'Games', icon: '􀛸' },
  { id: 'apps', label: 'Apps', icon: '􀯵' },
  { id: 'search', label: 'Search', icon: '􀊫' },
]

const meta = {
  title: 'Navigation/TabBar',
  component: TabBar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    items,
    defaultActive: 'today',
  },
} satisfies Meta<typeof TabBar>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const ThreeTabs: Story = {
  args: {
    items: items.slice(0, 3),
    defaultActive: 'today',
  },
}

/** Controlled usage — active state lives in the parent. */
export const Controlled: Story = {
  render: (args) => {
    const [active, setActive] = useState('apps')
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div className="text-footnote text-secondary">Active: {active}</div>
        <TabBar {...args} active={active} onChange={setActive} />
      </div>
    )
  },
}
