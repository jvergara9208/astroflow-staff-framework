import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { fileURLToPath } from 'url';

// 🚀 Solución para ES Modules: Reemplazo nativo de __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar el archivo .env desde la raíz de forma segura
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1, 
  workers: process.env.CI ? 4 : undefined,
  reporter: [['html'], ['list']],
  use: {
    // if the process.env.BASE_URL is not set, default to the Astroflow staging environment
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