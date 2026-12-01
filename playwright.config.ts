import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defineConfig, devices } from "@playwright/test";


import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, process.env.TEST_ENV ? `.env.${process.env.TEST_ENV}` : '.env') });

const firefoxHome = join(tmpdir(), "playwright-firefox-home");
mkdirSync(firefoxHome, { recursive: true });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // timeout: 4000,
  expect: {
    timeout: 5000,
  },
  globalTimeout: 60000,
  fullyParallel: true,
  retries:  1,
  reporter: "html",

  use: {
    baseURL: process.env.URL,
    navigationTimeout: 60000,

    trace: "on-first-retry",
    video: "off",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
        launchOptions: {
          env: { ...process.env, CFFIXED_USER_HOME: firefoxHome },
        },
      },
    },

    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },

    
  ],


});
