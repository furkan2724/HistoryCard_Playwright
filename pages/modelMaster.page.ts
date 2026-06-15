import { Page, expect } from '@playwright/test';

export class ModelMasterPage {
  constructor(private page: Page) {}

  async navigateToModelMaster() {
    await this.page.getByText('Admin / Manager').nth(1).click();
    await this.page.getByRole('button', { name: 'Master' }).click();
    await this.page.getByRole('button', { name: 'Model Master' }).click();
    await expect(this.page.getByRole('heading', { name: 'Model Master' })).toBeVisible();
  }

  async addMaster(modelType: string, krsModel: string, rotorLength: string, weight: string) {
    await this.page.getByRole('button', { name: 'Add Master' }).click();

    await this.page.getByRole('combobox', { name: 'Select or Type Model Type *' }).click();
    await this.page.getByRole('option', { name: modelType }).click();

    await this.page.getByRole('textbox', { name: 'KRS Model' }).fill(krsModel);
    await this.page.getByPlaceholder('Rotor Casing Length *').fill(rotorLength.toString());
    await this.page.getByPlaceholder('Weight *').fill(weight.toString());

    await this.page.getByRole('radio', { name: 'Active', exact: true }).check();
    await this.page.getByRole('button', { name: 'Save' }).click();

  //  await expect(this.page.getByText(krsModel)).toBeVisible();
  }
}
