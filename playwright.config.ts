import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },

  // Configure visual comparison
  expect: {
    toHaveScreenshot: {
      // Allow slight differences due to anti-aliasing
      maxDiffPixelRatio: 0.01,
      // Animation stabilization
      animations: 'disabled',
    },
  },

  // Snapshot path configuration
  snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}{ext}',

  projects: [
    // Desktop viewports
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Desktop Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    // Tablet viewports
    {
      name: 'Tablet Landscape',
      use: { 
        ...devices['iPad Pro 11 landscape'],
      },
    },
    {
      name: 'Tablet Portrait',
      use: { 
        ...devices['iPad Pro 11'],
      },
    },
    // Mobile viewports
    {
      name: 'Mobile iOS',
      use: { ...devices['iPhone 13'] },
    },
    {
      name: 'Mobile Android',
      use: { ...devices['Pixel 5'] },
    },
  ],

  // Start dev server before running tests
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
