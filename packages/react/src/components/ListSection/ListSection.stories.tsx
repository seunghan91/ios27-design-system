import type { Meta, StoryObj } from '@storybook/react'
import { ListSection } from './ListSection'
import { ListRow } from '../ListRow'
import { Icon } from '../../lib'

const meta = {
  title: 'Lists/ListSection',
  component: ListSection,
  tags: ['autodocs'],
  args: {
    header: 'General',
  },
  argTypes: {
    header: { control: 'text' },
    footer: { control: 'text' },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 390, padding: 16, background: 'var(--bg-grouped-primary)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ListSection>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: {
    children: (
      <>
        <ListRow trailing="Home">Wi-Fi</ListRow>
        <ListRow trailing="On">Bluetooth</ListRow>
        <ListRow separator={false} trailing="Off">
          Airplane Mode
        </ListRow>
      </>
    ),
  },
}

export const WithHeaderAndFooter: Story = {
  args: {
    header: 'Notifications',
    footer: 'Choose how and when you are alerted across the system.',
    children: (
      <>
        <ListRow disclosure>Allow Notifications</ListRow>
        <ListRow disclosure separator={false}>
          Sounds
        </ListRow>
      </>
    ),
  },
}

export const HeaderOnly: Story = {
  args: {
    header: 'Account',
    footer: undefined,
    children: (
      <>
        <ListRow disclosure>Apple ID</ListRow>
        <ListRow disclosure separator={false}>
          iCloud
        </ListRow>
      </>
    ),
  },
}

export const NoHeaderNoFooter: Story = {
  args: {
    header: undefined,
    footer: undefined,
    children: (
      <>
        <ListRow leading={<Icon label="Star">★</Icon>} disclosure>
          Favorites
        </ListRow>
        <ListRow leading={<Icon label="Clock">🕐</Icon>} disclosure separator={false}>
          Recents
        </ListRow>
      </>
    ),
  },
}
