import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { SearchBar } from './SearchBar'

const meta = {
  title: 'Forms/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  args: {
    placeholder: 'Search',
  },
  argTypes: {
    onChange: { action: 'change' },
    onInput: { action: 'input' },
    onSubmit: { action: 'submit' },
    onCancel: { action: 'cancel' },
  },
} satisfies Meta<typeof SearchBar>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const CustomPlaceholder: Story = {
  args: { placeholder: 'Search apps and games' },
}

/** Controlled usage: value reflects in a label, Enter submits, Cancel clears. */
export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState('')
    const [submitted, setSubmitted] = useState<string | null>(null)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 320 }}>
        <SearchBar
          {...args}
          value={value}
          onChange={setValue}
          onSubmit={(v) => setSubmitted(v)}
          onCancel={() => setSubmitted(null)}
        />
        <div className="text-footnote text-secondary">
          value: <code>{value || '∅'}</code> · submitted:{' '}
          <code>{submitted ?? '∅'}</code>
        </div>
      </div>
    )
  },
}

export const WithInitialValue: Story = {
  args: { defaultValue: 'iOS 27' },
}
