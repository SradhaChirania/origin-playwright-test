import { Page, Locator, expect } from "@playwright/test";
import { removeSpaces, extractPdfText } from "../helpers/fileUtils";
import path from 'path';
import fs from 'fs';


export class PricingPage {
    readonly page: Page;
    readonly addressSearch: Locator;
    readonly electricityCheckBox: Locator;
    readonly plansTable: Locator;
    readonly planRows: Locator;
    readonly headless: boolean;
    readonly FUEL_TYPE = 'fuel type gas';
    readonly MEGA_JOULE = 'mj';
    readonly URL = 'https://www.originenergy.com.au/pricing.html';
    readonly TITLE = 'Compare Electricity and Gas Prices - Origin Energy';
    readonly FILE_NAME = 'plan.pdf';
    readonly DOWNLOAD_DIR: string;

    constructor(page: Page) {
        this.page = page;
        this.addressSearch = this.page.getByRole('combobox', { name: 'Your address' });
        this.electricityCheckBox = this.page.getByRole('checkbox', { name: 'Electricity' });
        this.plansTable = this.page.getByRole('table');
        this.planRows = this.plansTable.locator('tr');
        this.DOWNLOAD_DIR = process.env.DOWNLOAD_DIR || 'downloads';
        this.headless = process.env.HEADLESS ? process.env.HEADLESS === 'true' : true
    }

    async searchAndSelectAddress(address: string) {
        await this.addressSearch.fill(address);
        await this.page.waitForLoadState("domcontentloaded");
        await this.page.getByRole('option', { name: address }).click();
        await this.waitForPlansApiResponse();
    }

    async navigateToUrl() {
        await this.page.goto(this.URL);
        await expect(this.page).toHaveTitle(this.TITLE);
    }

    async uncheckElectricity() {
        await this.electricityCheckBox.uncheck();
        await this.waitForPlansApiResponse();
    }

    async waitForPlansApiResponse() {
        await this.page.waitForResponse(response =>
            response.url().includes('/energydocs/') && response.status() === 200);
    }

    async selectPlanByName(planName: string) {
        await this.page.getByRole('link', { name: planName }).first().click();
    }

    async verifyPlansReturned() {
        expect(await this.planRows.count()).toBeGreaterThan(1);
    }

    async verifyPlanInNewTab(context: any) {

        const pagePromise = context.waitForEvent('page');
        const newPage = await pagePromise;

        const pages = context.pages();
        console.log('Number of tabs:', pages.length);

        expect(pages.length).toBe(2);
        return newPage;
    }

    async downloadPDF(planPage: Page) {
        // Make a GET request to the plan page URL and get the PDF as a buffer
        const response = await planPage.request.get(planPage.url());
        const buffer = await response.body();

        const downloadPath = path.join(process.cwd(), this.DOWNLOAD_DIR);
        // Create the directory if it does not exist
        if (!fs.existsSync(downloadPath)) {
            fs.mkdirSync(downloadPath);
        }
        const filePath = path.join(downloadPath, this.FILE_NAME);
        fs.writeFileSync(filePath, buffer);

        console.log(`Downloaded file saved to: ${filePath}`);
        return filePath;

    }

    async downloadAndVerifyPdf(planName: string, newPage: Page) {
        const downloadPath = path.resolve(this.DOWNLOAD_DIR);
        let filePath;
        if (!this.headless) {
            filePath = await this.downloadPDF(newPage);
        }
        else {
            filePath = await this.downloadPDFInHeadlessMode(downloadPath, planName);
        }
        const buffer = fs.readFileSync(filePath);
        const fullText = (await extractPdfText(buffer)).toLowerCase();
        expect(removeSpaces(fullText)).toContain(removeSpaces(this.FUEL_TYPE));
        expect(removeSpaces(fullText)).toContain(removeSpaces(this.MEGA_JOULE));
    }

    async downloadPDFInHeadlessMode(downloadPath: string, planName: string) {
        // Wait for the download event before clicking the link
        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.page.getByRole('link', { name: planName }).first().click()
        ]);
        const filePath = path.join(downloadPath, download.suggestedFilename());
        // Save the downloaded file to the specified path
        await download.saveAs(filePath);
        console.log('Downloaded PDF:', filePath);
        return filePath;
    }

}