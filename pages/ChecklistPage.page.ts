import { Page } from '@playwright/test';

export class ChecklistPage {
  constructor(private page: Page) { }

  // Convert Excel flat data → structured hierarchy
  private transformData(rows: any[]) {

    const processMap: any = {};

    for (const row of rows) {

      const processName = row['Process Name']?.trim();
      const category = row['Category']?.trim();
      const parameter = row['Parameter']?.trim();
      const type = row['Type']?.trim();

      if (!processMap[processName]) {
        processMap[processName] = {
          processName,
          weightage: row['Weightage'],
          categories: {}
        };
      }

      if (!processMap[processName].categories[category]) {
        processMap[processName].categories[category] = {
          name: category,
          parameters: []
        };
      }

      processMap[processName].categories[category].parameters.push({
        name: parameter,
        type: type
      });
    }

    return Object.values(processMap).map((process: any) => ({
      processName: process.processName,
      weightage: process.weightage,
      categories: Object.values(process.categories)
    }));
  }

  async createProcessesAndChecklist(rawRows: any[]) {

    const structuredData: any = this.transformData(rawRows);

    for (let stepIndex = 0; stepIndex < structuredData.length; stepIndex++) {

      const step = structuredData[stepIndex];

      // ==============================
      // 1️⃣ CLICK ADD PROCESS
      // ==============================
      await this.page.getByRole('button', { name: 'Add Process' }).click();

      // Fill Process Name
      await this.page
        .getByPlaceholder('Enter Parameters')
        .last()
        .fill(step.processName);
      await this.page
        .locator('input[placeholder="0"]')
        .last()
        .fill(String(step.weightage));

      // ==============================
      // 2️⃣ CLICK CHECKLIST ICON
      // ==============================
      await this.page
        .getByRole('button', { name: 'Create Checklist' })
        .last()
        .click();

      // ==============================
      // 3️⃣ CREATE CHECKLIST (Name = Process Name)
      // ==============================
      await this.page
        .getByPlaceholder('Enter checklist name')
        .fill(step.processName);

      // ==============================
      // CATEGORY LOOP
      // ==============================
      for (let catIndex = 0; catIndex < step.categories.length; catIndex++) {

        const category = step.categories[catIndex];

        // Add Category if not the first one
        if (catIndex > 0) {
          await this.page.getByRole('button', { name: 'Add Category' }).click();
        }

        // Fill Category Name
        await this.page
          .locator('input[placeholder="Category Name"]')
          .nth(catIndex)
          .fill(category.name);

        // ==============================
        // PARAMETER LOOP (Fixed for multiple parameters)
        // ==============================
        for (let paramIndex = 0; paramIndex < category.parameters.length; paramIndex++) {

          const param = category.parameters[paramIndex];

          // Click "Add Parameter" for all but first parameter
          if (paramIndex > 0) {
            await this.page
              .locator('button:has-text("Add Parameter")')
              .nth(catIndex)
              .click();
          }

          // Fill the last parameter input (newly added)
          await this.page
            .getByPlaceholder('Enter parameter name')
            .last()
            .fill(param.name);

          // Instrument
          await this.page
            .getByRole('combobox', { name: 'Select Instrument' })
            .last()
            .click();
          await this.page.getByRole('option', { name: 'VISUAL INSPECTION' }).click();

          // Type
          await this.page
            .getByRole('combobox', { name: 'Select Type' })
            .last()
            .click();
          await this.page.getByRole('option', { name: param.type }).click();

          // Variable type handling
          if (param.type?.toLowerCase().includes('variable')) {
            await this.page.locator('[id$="-lsl"]').last().fill('0');
            await this.page.locator('[id$="-usl"]').last().fill('10');

            await this.page
              .getByRole('combobox', { name: 'Unit' })
              .last()
              .click();
            await this.page
              .getByRole('option', { name: 'NUMBER', exact: true })
              .click();
          }
        }
      }

      // ==============================
      // SAVE CHECKLIST AFTER ALL CATEGORIES & PARAMETERS
      // ==============================
      await this.page.getByRole('button', { name: 'Save' }).click();

    }
  }
}
