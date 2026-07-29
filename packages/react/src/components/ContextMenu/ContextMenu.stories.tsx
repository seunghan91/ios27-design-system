import type { Meta, StoryObj } from '@storybook/react'
import { ContextMenu } from './ContextMenu'

const meta = {
  title: 'Overlays/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ContextMenu>

export default meta
type Story = StoryObj<typeof meta>

const Trigger = ({ label = 'Right-click me' }: { label?: string }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 240,
      height: 140,
      borderRadius: 16,
      background: 'var(--fill-tertiary)',
      color: 'var(--label-secondary)',
      userSelect: 'none',
      cursor: 'context-menu',
    }}
    className="text-callout"
  >
    {label}
  </div>
)

/** Interactive playground — right-click the card to open the menu. */
export const Playground: Story = {
  args: {
    groups: [
      {
        items: [
          { label: 'Copy', icon: '⧉', onClick: () => {} },
          { label: 'Duplicate', icon: '⧉', onClick: () => {} },
          { label: 'Share', icon: '􀈂', onClick: () => {} },
        ],
      },
      {
        items: [{ label: 'Delete', icon: '􀈒', destructive: true, onClick: () => {} }],
      },
    ],
    children: <Trigger />,
  },
}

/** Single group, no separators. */
export const SingleGroup: Story = {
  args: {
    groups: [
      {
        items: [
          { label: 'Edit', onClick: () => {} },
          { label: 'Pin', onClick: () => {} },
          { label: 'Mute', onClick: () => {} },
        ],
      },
    ],
    children: <Trigger label="One group" />,
  },
}

/** Multiple groups separated by dividers. */
export const GroupedActions: Story = {
  args: {
    groups: [
      {
        items: [
          { label: 'Reply', onClick: () => {} },
          { label: 'Forward', onClick: () => {} },
        ],
      },
      {
        items: [
          { label: 'Mark as Unread', onClick: () => {} },
          { label: 'Flag', onClick: () => {} },
        ],
      },
      {
        items: [{ label: 'Delete', destructive: true, onClick: () => {} }],
      },
    ],
    children: <Trigger label="Three groups" />,
  },
}

/** With leading icons on every item. */
export const WithIcons: Story = {
  args: {
    groups: [
      {
        items: [
          { label: 'Favorite', icon: '★', onClick: () => {} },
          { label: 'Bookmark', icon: '🔖', onClick: () => {} },
          { label: 'Remove', icon: '🗑', destructive: true, onClick: () => {} },
        ],
      },
    ],
    children: <Trigger label="With icons" />,
  },
}
