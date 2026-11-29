import { defineConfig, coverageConfigDefaults } from 'vitest/config'
import path from 'path'

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
  resolve: {
    alias: {
      '@': path.resolve('./'),
      'next/image': path.resolve('./__mocks__/next-image-mock.tsx'),
      'next/font/google': path.resolve('./__mocks__/next-font-google-mock.ts'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./setupTests.ts'],
    globals: true,
    coverage: {
      exclude: [
        ...coverageConfigDefaults.exclude,
        'data/faqData.ts',
        'data/services.ts',
        'data/testimonials.ts',
        'lib/**',
        'next.config.ts',
        '__mocks__/**',
      ],
    },
  },
})
