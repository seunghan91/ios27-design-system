import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Sheet } from './Sheet'
import { Button } from '../Button'

const meta = {
  title: 'Overlays/Sheet',
  component: Sheet,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    grabber: true,
    detent: 'large',
    title: 'Sheet Title',
    children: 'Sheet content',
  },
  argTypes: {
    detent: {
      control: 'inline-radio',
      options: ['medium', 'large', 'full'],
    },
    grabber: { control: 'boolean' },
  },
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

const SampleBody = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <p className="text-body">
      Drag the grabber down to dismiss, tap the backdrop, or press Escape.
    </p>
    <p className="text-callout text-secondary">
      The sheet traps focus while open and restores it on close.
    </p>
  </div>
)

/** Interactive playground — toggles `open` via the trigger button. */
export const Playground: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Sheet</Button>
        <Sheet {...args} open={open} onChange={setOpen}>
          <SampleBody />
        </Sheet>
      </>
    )
  },
}

/** Medium detent (~50vh). */
export const MediumDetent: Story = {
  args: { detent: 'medium', title: 'Filters' },
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Medium</Button>
        <Sheet {...args} open={open} onChange={setOpen}>
          <SampleBody />
        </Sheet>
      </>
    )
  },
}

/** Large detent (~85vh). */
export const LargeDetent: Story = {
  args: { detent: 'large', title: 'Details' },
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Large</Button>
        <Sheet {...args} open={open} onChange={setOpen}>
          <SampleBody />
        </Sheet>
      </>
    )
  },
}

/** Full detent (~100vh). */
export const FullDetent: Story = {
  args: { detent: 'full', title: 'Compose' },
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Full</Button>
        <Sheet {...args} open={open} onChange={setOpen}>
          <SampleBody />
        </Sheet>
      </>
    )
  },
}

/** Without a grabber pill. */
export const NoGrabber: Story = {
  args: { grabber: false, detent: 'medium', title: 'No Grabber' },
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Sheet</Button>
        <Sheet {...args} open={open} onChange={setOpen}>
          <SampleBody />
        </Sheet>
      </>
    )
  },
}

/** No header title — grabber only. */
export const NoTitle: Story = {
  args: { title: undefined, detent: 'medium' },
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Sheet</Button>
        <Sheet {...args} open={open} onChange={setOpen}>
          <SampleBody />
        </Sheet>
      </>
    )
  },
}
