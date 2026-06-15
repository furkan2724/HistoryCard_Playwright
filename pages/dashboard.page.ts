import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) { }

  async navigateToProcessWorkflow() {
    const element = this.page.getByText('Admin / Manager').nth(1); // zero-based
    await element.click();

    await this.page.getByRole('button', { name: 'Master' }).click();
    await this.page.getByRole('button', { name: 'Process Workflow' }).click();
    await expect(
      this.page.getByRole('heading', { name: 'Process Workflow' })
    ).toBeVisible();
  }

    async navigateToOTM() {
    const element = this.page.getByText('Admin / Manager').nth(1); // zero-based
    await element.click();

    await this.page.getByRole('button', { name: 'Master' }).click();
    await this.page.getByRole('button', { name: 'OTM' }).click();
    await expect(
      this.page.getByRole('heading', { name: 'OTM' })
    ).toBeVisible();
  }

}
