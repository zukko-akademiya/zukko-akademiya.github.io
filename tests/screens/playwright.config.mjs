// Dizayn skrinshotlari (testlar emas): asosiy sahifalarni sinov rejimida rasmga oladi.
// SITE_ROOT — qaysi nusxa olinadi (masalan, PR'ning asosi), SHOT_LABEL — papka nomi (oldin / keyin).
import { defineConfig, devices } from '@playwright/test';
import { resolve } from 'node:path';

const PORT = Number(process.env.PORT || 8091);
const ROOT = resolve(process.env.SITE_ROOT || '.'); // buyruq ishga tushgan papkaga nisbatan

export default defineConfig({
  testDir: '.',
  timeout: 90_000,
  workers: 2,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}`, serviceWorkers: 'block' },
  webServer: { command: `node "${ROOT}/tests/serve.mjs"`, port: PORT, reuseExistingServer: false, env: { PORT: String(PORT) } },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 860 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
