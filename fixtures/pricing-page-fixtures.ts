import { test as base } from '@playwright/test';
import { PricingPage } from '../pages/PricingPage'

type MyFixtures = {
  pricingPage: PricingPage;
};

export const test = base.extend<MyFixtures>({
  pricingPage: async ({ page }, use) => {
    const pricingPage = new PricingPage(page);
    await pricingPage.navigateToUrl();
    await use(pricingPage);
  },
});