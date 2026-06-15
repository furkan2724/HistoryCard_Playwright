import { Page, expect } from '@playwright/test';

export class OTMPage {
  constructor(private page: Page) {}

  async clickAddOTM() {
  //  await this.page.getByRole('button', { name: 'OTM' }).click();
    await this.page.getByRole('button', { name: 'Add OTM' }).click();
  }

  async validateEmptyForm() {
    await this.page.getByRole('button', { name: 'Save' }).click();
    await expect(this.page.getByText('Project No is required')).toBeVisible();
  }

  async fillForm(modelType: string, model: string, projectNo: string) {
    await this.page.getByRole('textbox', { name: 'Project No *' }).fill(projectNo);

    await this.page.getByRole('combobox', { name: 'Select or Type Customer Name *' }).click();
    await this.page.getByRole('option', { name: 'Kirloskar Pneumatic' }).click();

    await this.page.getByRole('combobox', { name: 'Select Model Type *' }).click();
    await this.page.getByRole('option', { name: modelType }).click();

    await this.page.getByRole('combobox', { name: 'Select KRS Model *' }).click();
    await this.page.getByRole('option', { name: model }).click();

    await this.page.locator('#otm-evaporation-temperature-input').fill('0.1');
    await this.page.locator('#otm-condensation-temperature-input').fill('10');

    await this.page.locator('#otm-otm-date-input').fill('2026-06-16');
    await this.page.locator('#otm-cdd-date-input').fill('2026-06-16');
  }

  async uploadFile(filePath: string) {
    await this.page.getByRole('button', { name: 'Upload File' }).setInputFiles(filePath);
  }

  async saveForm() {
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async verifySuccess() {
    await this.page.getByText('Data added successfully').isVisible();
  }

  async closeView() {
    await this.page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.css-3ft3ql > path').first().click();
    await this.page.getByRole('button', { name: 'Cancel' }).click();
  }
}