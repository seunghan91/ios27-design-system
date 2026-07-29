import type { Preview } from '@storybook/react'

// Foundation tokens + typography + materials (design-system CSS).
import '../src/styles/foundation.css'

// Load every component's CSS so stories render fully styled without coupling
// to the Phase-6-assembled src/styles.css. Vite-only glob (Storybook react-vite).
const componentStyles = import.meta.glob('../src/components/**/*.css', { eager: true })
void componentStyles

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'grouped',
      values: [
        { name: 'grouped', value: '#f2f2f7' },
        { name: 'base', value: '#ffffff' },
        { name: 'dark', value: '#000000' },
      ],
    },
    a11y: {
      // P0: surface WCAG violations in the a11y panel for every story.
      config: {},
    },
  },
  globalTypes: {
    theme: {
      description: 'iOS 27 color scheme',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme ?? 'light'
      document.documentElement.setAttribute('data-theme', theme)
      return Story()
    },
  ],
}

export default preview
