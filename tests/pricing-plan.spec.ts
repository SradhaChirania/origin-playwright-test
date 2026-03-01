import { test as test } from '../fixtures/pricing-page-fixtures';

const ADDRESS = '17 Bolinda Road, BALWYN NORTH VIC';
const PLAN_NAME = 'Origin Basic';


  test('Verify gas plan for selected address', async ({ pricingPage, context }) => {
  await pricingPage.searchAndSelectAddress(ADDRESS);
  await pricingPage.verifyPlansReturned();
  await pricingPage.uncheckElectricity();
  await pricingPage.verifyPlansReturned();
  await pricingPage.selectPlanByName(PLAN_NAME);
  const planPage = await pricingPage.verifyPlanInNewTab(context);
  await pricingPage.downloadAndVerifyPdf(PLAN_NAME, planPage);

});