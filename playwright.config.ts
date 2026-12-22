import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3107';
export default defineConfig({
  testDir: './e2e',
  forbidOnly: true,
  retries: 0,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', testIgnore: '**/quality.spec.ts', use: devices['Desktop Firefox'] },
    { name: 'webkit', testIgnore: '**/quality.spec.ts', use: devices['Desktop Safari'] },
    { name: 'mobile-chrome', testIgnore: '**/quality.spec.ts', use: devices['Pixel 5'] },
    { name: 'mobile-safari', testIgnore: '**/quality.spec.ts', use: devices['iPhone 12'] },
  ],
  webServer: {
    command: 'node scripts/serve-test.mjs',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 90000,
  },
});
