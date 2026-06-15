import { test } from '../fixtures/auth.fixture';
import { ModelMasterPage } from '../pages/modelMaster.page';

test('Verify Add Master', async ({ page }) => {
  const modelMaster = new ModelMasterPage(page);

  await modelMaster.navigateToModelMaster();

  await modelMaster.addMaster(
    '4 Series',
    'KRS013',
    '0.1',
    '50'
  );
});