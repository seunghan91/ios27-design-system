import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Alert } from './Alert'
import { Button } from '../Button'

const meta = {
  title: 'Overlays/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    title: 'Delete item?',
    message: 'This action cannot be undone.',
    actions: [
      { label: 'Cancel', style: 'cancel', onClick: () => {} },
      { label: 'Delete', style: 'destructive', onClick: () => {} },
    ],
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

/** Interactive playground — toggles `open` via the trigger button. */
export const Playground: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Show Alert</Button>
        <Alert
          {...args}
          open={open}
          onChange={setOpen}
          actions={[
            { label: 'Cancel', style: 'cancel', onClick: () => {} },
            { label: 'Delete', style: 'destructive', onClick: () => {} },
          ]}
        />
      </>
    )
  },
}

/** Two-action confirm (Cancel + Destructive). */
export const Destructive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="tinted" onClick={() => setOpen(true)}>
          Delete Account
        </Button>
        <Alert
          {...args}
          open={open}
          onChange={setOpen}
          title="Delete Account?"
          message="All of your data will be permanently removed."
          actions={[
            { label: 'Cancel', style: 'cancel', onClick: () => {} },
            { label: 'Delete', style: 'destructive', onClick: () => {} },
          ]}
        />
      </>
    )
  },
}

/** Single OK acknowledgement. */
export const SingleAction: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Show Notice</Button>
        <Alert
          {...args}
          open={open}
          onChange={setOpen}
          title="Saved"
          message="Your changes have been saved."
          actions={[{ label: 'OK', style: 'default', onClick: () => {} }]}
        />
      </>
    )
  },
}

/** Title only — message omitted. */
export const TitleOnly: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Show Alert</Button>
        <Alert
          {...args}
          open={open}
          onChange={setOpen}
          title="Are you sure?"
          message={undefined}
          actions={[
            { label: 'No', style: 'cancel', onClick: () => {} },
            { label: 'Yes', onClick: () => {} },
          ]}
        />
      </>
    )
  },
}

/** Three actions stack vertically. */
export const StackedActions: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Show Options</Button>
        <Alert
          {...args}
          open={open}
          onChange={setOpen}
          title="Unsaved changes"
          message="What would you like to do?"
          actions={[
            { label: 'Save', onClick: () => {} },
            { label: 'Discard', style: 'destructive', onClick: () => {} },
            { label: 'Cancel', style: 'cancel', onClick: () => {} },
          ]}
        />
      </>
    )
  },
}

/** Open on mount (uncontrolled, `defaultOpen`). */
export const DefaultOpen: Story = {
  args: {
    defaultOpen: true,
    actions: [
      { label: 'Cancel', style: 'cancel', onClick: () => {} },
      { label: 'Delete', style: 'destructive', onClick: () => {} },
    ],
  },
}
