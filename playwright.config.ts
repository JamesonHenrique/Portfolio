import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const cacheDir = join(homedir(), '.cache', 'ms-playwright');

function pickExecutable(candidates: string[]): string | undefined {
  if (process.env.CI) return undefined;
  return candidates.find((p) => existsSync(p));
}

const chromiumExe = pickExecutable([
  join(cacheDir, 'chromium-1255', 'chrome-linux64', 'chrome'),
  join(cacheDir, 'chromium-1248', 'chrome-linux64', 'chrome'),
]);
const firefoxExe = pickExecutable([
  join(cacheDir, 'firefox-1589', 'firefox', 'firefox'),
  join(cacheDir, 'firefox-1572', 'firefox', 'firefox'),
  join(cacheDir, 'firefox-1555', 'firefox', 'firefox'),
]);
const webkitExe = pickExecutable([
  join(cacheDir, 'webkit-2388', 'pw_run.sh'),
  join(cacheDir, 'webkit-2370', 'pw_run.sh'),
]);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4321',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(chromiumExe ? { launchOptions: { executablePath: chromiumExe } } : {}),
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        ...(firefoxExe ? { launchOptions: { executablePath: firefoxExe } } : {}),
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        ...(webkitExe ? { launchOptions: { executablePath: webkitExe } } : {}),
      },
    },
  ],
  webServer: {
    command: 'npm run preview -- --port 4321 --host 127.0.0.1',
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
