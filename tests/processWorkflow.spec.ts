import { test, expect } from '../fixtures/auth.fixture';
import { DashboardPage } from '../pages/dashboard.page';
import { ProcessWorkflowPage } from '../pages/processWorkflow.page';
import { ModelMasterPage } from '../pages/modelMaster.page';
import { ChecklistPage } from '../pages/ChecklistPage.page';
import { OTMPage } from '../pages/OTMPage.page';
import { readExcel, updateExcelCell } from '../utils/excelReader';

const testData = readExcel(
  'test-data/processWorkflow.xlsx',
  'Sheet1'
);

const excelData = readExcel(
  './test-data/checklist.xlsx',
  'Sheet1'
);

test.describe('Process Workflow - Excel Driven', () => {
  test.describe.configure({ mode: 'serial' });

  for (const [index, data] of (testData as any[]).entries()) {

    test(`Verify Add Master Flow - Row ${index + 1}`, async ({ page }) => {

      const modelMaster = new ModelMasterPage(page);

      const dynamicCode =
        `${data.code.replace(/[-\d]+$/, '')}${Date.now()
          .toString()
          .slice(-4)}`;

      updateExcelCell(
        'test-data/processWorkflow.xlsx',
        'Sheet1',
        index,
        'code',
        dynamicCode
      );

      data.code = dynamicCode;

      await modelMaster.navigateToModelMaster();

      await modelMaster.addMaster(
        data.series,
        dynamicCode,
        data.rotorCasingLength,
        data.weight
      );
    });

    test(`Verify Process Workflow Flow - Row ${index + 1}`, async ({ page }) => {

      const dashboard = new DashboardPage(page);
      const workflow = new ProcessWorkflowPage(page);
      const checklistPage = new ChecklistPage(page);

      const dynamicProcessName =
        `${data.processName.replace(/[-\d]+$/, '')}${Date.now()
          .toString()
          .slice(-4)}`;

      updateExcelCell(
        'test-data/processWorkflow.xlsx',
        'Sheet1',
        index,
        'processName',
        dynamicProcessName
      );

      data.processName = dynamicProcessName;

      await dashboard.navigateToProcessWorkflow();

      await workflow.createPackage(
        data.series,
        data.code,
        dynamicProcessName,
        data.formula,
        data.revNo
      );

      await workflow.addProcurementStep(
        data.stepTime
      );

      await checklistPage.createProcessesAndChecklist(
        excelData
      );

      await workflow.finalSave(
        dynamicProcessName
      );

      await expect(
        page.locator(`text=${dynamicProcessName}`)
      ).toBeVisible();
    });

    test(`Verify OTM Creation Flow - Row ${index + 1}`, async ({ page }) => {

      const dashboard = new DashboardPage(page);
      const otmPage = new OTMPage(page);

      const dynamicProjectNo =
        `${data.projectNo.replace(/[-\d]+$/, '')}${Date.now()
          .toString()
          .slice(-4)}`;

      updateExcelCell(
        'test-data/processWorkflow.xlsx',
        'Sheet1',
        index,
        'ProjectNo',
        dynamicProjectNo
      );

      data.projectNo = dynamicProjectNo;

      await dashboard.navigateToOTM();

      await otmPage.clickAddOTM();

      await otmPage.validateEmptyForm();

      await otmPage.fillForm(
        data.series,
        data.code,
        dynamicProjectNo
      );

      // await otmPage.uploadFile('motor.png');

      await otmPage.saveForm();

      await otmPage.verifySuccess();

      await otmPage.closeView();
    });
  }
});