import { test as setup } from '@playwright/test';
import fs from 'fs';
import { LoginPage } from '../pages/login.page';

setup('authenticate', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();

  await login.login(
    process.env.ADMIN_EMAIL!,
    process.env.ADMIN_PASSWORD!
  );

  await page.waitForTimeout(5000);

  const sessionStorageData = await page.evaluate(() => {
    const data: Record<string, string> = {};

    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);

      if (key) {
        data[key] = sessionStorage.getItem(key) || '';
      }
    }

    return data;
  });

  console.log(sessionStorageData);

  fs.writeFileSync(
    './auth/session.json',
    JSON.stringify(sessionStorageData, null, 2)
  );
});