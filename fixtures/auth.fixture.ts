import { test as base } from '@playwright/test';
import fs from 'fs';

export const test = base.extend({
  page: async ({ page }, use) => {

    const sessionData = JSON.parse(
      fs.readFileSync('./auth/session.json', 'utf-8')
    );

    await page.goto('https://uat-khione.indi4.io/');

    await page.evaluate((data) => {
      Object.entries(data).forEach(([key, value]) => {
        sessionStorage.setItem(key, value as string);
      });
    }, sessionData);

    await page.goto(
      'https://uat-khione.indi4.io/master-dashboard'
    );

    await use(page);
  }
});

export { expect } from '@playwright/test';