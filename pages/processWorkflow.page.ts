import { Page, expect } from '@playwright/test';

export class ProcessWorkflowPage {
  constructor(private page: Page) {}

  async createPackage(modelType: string, model: string, processName: string, formatNo: string, revNo: string) {
    await this.page.getByRole('button', { name: 'Create Package' }).click();

    await this.page.locator('#filter-model-type').click();
    await this.page.getByRole('option', { name: modelType }).click();

    await this.page.locator('#filter-krs-model').click();
    await this.page.getByRole('option', { name: model }).click();

    await this.page.getByPlaceholder('Enter process name').fill(processName);
    await this.page.getByPlaceholder('Enter format no').fill(formatNo);
    await this.page.getByPlaceholder('Enter Rev.no').fill(revNo); 
  }

  async addProcurementStep(duration: string) {
    await this.page.getByRole('button', { name: 'Add Procurement' }).click();

    const row = this.page.getByRole('row').filter({ hasText: 'Procurement' });
  //   await row.getByPlaceholder('Select').click();
  //  await this.page.getByRole('option', { name: duration }).click();

    await this.page.getByRole('button', { name: 'Create Checklist' }).click();
    await this.page.getByRole('button', { name: 'Save' }).click();

   //await expect(this.page.getByText('Checklist created successfully')).toBeVisible();
  }

  async addProcess(processName: string, step: string, duration: string) {
    await this.page.getByRole('button', { name: 'Add Process' }).click();

    const row = this.page.getByRole('row').filter({ hasText: 'Upload' }).nth(1);

    await row.getByPlaceholder('Enter Parameters').fill(processName);

    await row.getByPlaceholder('Select Step').click();
    await this.page.getByRole('option', { name: step }).click();

    // await row.getByPlaceholder('Select').click();
    // await this.page.getByRole('option', { name: duration }).click();
  }

  async createChecklist(checklistName: string) {
    await this.page.getByRole('button', { name: 'Create Checklist' }).click();

    await this.page.getByPlaceholder('Enter checklist name').fill(checklistName);
    await this.page.getByPlaceholder('Category Name').fill('Category1');
    await this.page.getByPlaceholder('Enter parameter name').fill('FirstParameter');

    await this.page.getByRole('combobox', { name: 'Select Instrument' }).click();
    await this.page.getByRole('option', { name: 'VISUAL INSPECTION' }).click();

    await this.page.getByRole('combobox', { name: 'Select Type' }).click();
    await this.page.getByRole('option', { name: 'Variable' }).click();

    await this.page.locator('#category-0-param-0-lsl').fill('0');
    await this.page.locator('#category-0-param-0-usl').fill('10');

    await this.page.getByRole('combobox', { name: 'Unit' }).click();
    await this.page.getByRole('option', { name: 'NUMBER', exact: true }).click();

  //  await this.page.getByRole('button', { name: 'Add Parameter' }).click();

    await this.page.getByRole('button', { name: 'Save' }).click();
  //  await expect(this.page.getByText('Checklist created successfully')).toBeVisible();
  }

  async copyChecklist() {
    await this.page.getByRole('button', { name: 'Copy Checklist' }).click();
    await expect(this.page.getByText('Checklist copied successfully')).toBeVisible();
  }

  async finalSave(processName: string) {
    await this.page.getByRole('button', { name: 'Save' }).click();
  //  await expect(this.page.getByRole('cell', { name: processName })).toBeVisible();
  }
}
