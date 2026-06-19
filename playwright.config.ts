import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Cargar el archivo .env desde la raíz del proyecto
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1, 
  workers: process.env.CI ? 4 : undefined,
  reporter: [['html'], ['list']],
  use: {
    // Si process.env.BASE_URL no viene definida, usa el fallback local por seguridad
    baseURL: process.env.BASE_URL || 'https://astroflow.wingflows.com',
    trace: 'on-first-retry', 
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});