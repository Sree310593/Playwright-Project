// @ts-check
const { devices } = require('@playwright/test');
const config = {
 testDir: './tests',
 testMatch: '**/*.spec.js',
 retries: 0,
 fullyParallel: true,
 workers: 3,

 /* Maximum time one test can run for. */
 timeout: 30 * 1000,
 expect: {
   timeout: 5000
 },
 reporter: 'html',
 /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
 use: {
   actionTimeout: 10 * 1000,
   navigationTimeout: 30 * 1000,
   headless: true,
   screenshot: 'on',
   trace: 'retain-on-failure',//off,on
 },
 projects: [
   { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
   // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
   // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
 ],
};
module.exports = config;