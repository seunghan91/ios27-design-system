import type { Meta, StoryObj } from '@storybook/react'
import { ListRow } from './ListRow'
import { Icon } from '../../lib'

const meta = {
  title: 'Lists/ListRow',
  component: ListRow,
  tags: ['autodocs'],
  args: {
    children: 'List row',
    disclosure: false,
    separator: true,
  },
  argTypes: {
    onClick: { action: 'click' },
    leading: { control: false },
    trailing: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 390, background: 'var(--bg-grouped-secondary)', borderRadius: 10, overflow: 'hidden' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ListRow>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithDisclosure: Story = {
  args: { disclosure: true, children: 'General' },
}

export const WithTrailing: Story = {
  args: { trailing: 'On', children: 'Wi-Fi' },
}

export const WithLeading: Story = {
  args: { leading: <Icon label="Star">★</Icon>, children: 'Favorites' },
}

export const FullRow: Story = {
  args: {
    leading: <Icon label="Bell">🔔</Icon>,
    trailing: 'iPhone',
    disclosure: true,
    children: 'Notifications',
  },
}

export const Interactive: Story = {
  args: {
    disclosure: true,
    children: 'Tap me (Enter / Space)',
    onClick: () => {},
  },
}

export const NoSeparator: Story = {
  args: { separator: false, children: 'Last row in section' },
}

export const Stacked: Story = {
  render: (args) => (
    <>
      <ListRow {...args} leading={<Icon label="Airplane">✈️</Icon>} trailing="Off" disclosure>
        Airplane Mode
      </ListRow>
      <ListRow {...args} leading={<Icon label="Wifi">📶</Icon>} trailing="Home" disclosure>
        Wi-Fi
      </ListRow>
      <ListRow {...args} leading={<Icon label="Bluetooth">🔵</Icon>} trailing="On" disclosure separator={false}>
        Bluetooth
      </ListRow>
    </>
  ),
}
