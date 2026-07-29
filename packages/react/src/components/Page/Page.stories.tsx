import type { Meta, StoryObj } from '@storybook/react'
import { Page } from './Page'
import { ListSection } from '../ListSection'
import { ListRow } from '../ListRow'

const meta = {
  title: 'Layout/Page',
  component: Page,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    toolbar: { control: false },
    tabbar: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>

/** A lightweight stand-in toolbar (real apps pass `<Toolbar>` here). */
function DemoToolbar() {
  return (
    <div
      className="material-chrome"
      style={{
        height: 'var(--toolbar-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'var(--weight-semibold)',
      }}
    >
      Settings
    </div>
  )
}

/** A lightweight stand-in tab bar (real apps pass `<TabBar>` here). */
function DemoTabBar() {
  return (
    <div
      className="material-chrome"
      style={{
        height: 'var(--tabbar-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
      }}
    >
      <span>Home</span>
      <span>Search</span>
      <span>Profile</span>
    </div>
  )
}

function DemoContent() {
  return (
    <div style={{ padding: 16 }}>
      <ListSection header="General">
        <ListRow disclosure>About</ListRow>
        <ListRow disclosure>Software Update</ListRow>
        <ListRow disclosure separator={false}>
          Storage
        </ListRow>
      </ListSection>
      <ListSection header="Display & Brightness" footer="Scroll to see the layout stay fixed.">
        <ListRow trailing="Automatic" disclosure>
          Appearance
        </ListRow>
        <ListRow trailing="Off" disclosure separator={false}>
          True Tone
        </ListRow>
      </ListSection>
      {Array.from({ length: 12 }, (_, i) => (
        <ListSection key={i} header={`Section ${i + 1}`}>
          <ListRow disclosure separator={false}>{`Filler row ${i + 1}`}</ListRow>
        </ListSection>
      ))}
    </div>
  )
}

export const Playground: Story = {
  args: {
    toolbar: <DemoToolbar />,
    tabbar: <DemoTabBar />,
    children: <DemoContent />,
  },
}

export const ToolbarOnly: Story = {
  args: {
    toolbar: <DemoToolbar />,
    children: <DemoContent />,
  },
}

export const TabBarOnly: Story = {
  args: {
    tabbar: <DemoTabBar />,
    children: <DemoContent />,
  },
}

export const ContentOnly: Story = {
  args: {
    children: <DemoContent />,
  },
}
