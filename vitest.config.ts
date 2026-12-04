import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    pool: 'forks',
    maxWorkers: 1,
    isolate: false,
    testTimeout: 10000,
    hookTimeout: 10000,
  },
})
