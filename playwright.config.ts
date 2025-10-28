import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: ['features/**/*.feature'],
  steps: ['steps/**/*.ts'],
  outputDir: 'tests/generated'
});

export default defineConfig({
  testDir,
  use: {
    headless: false,                    // Run in non-headless mode
    viewport: { width: 1280, height: 800 }  // Browser viewport
  },
  timeout: 30000                        // Test timeout (30 seconds)
});