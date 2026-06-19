import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/main.page';
import { DataFactory } from '../utils/dataFactory';

test.describe('Astroflow - Comprehensive Operational Form Validation Suite', () => {
  
  test('Should navigate to /rfq, inspect form contents, and submit operational request successfully', async ({ page }) => {
    const mainPage = new MainPage(page);
    const complexTestData = DataFactory.generateComplexQuotePayload();

    // 1. Navigate to the base platform URL
    await test.step('Navigate to Astroflow Platform Home', async () => {
      await mainPage.navigateToHome();
    });

    // 2. Click Request a Quote and validate state transition via URL
    await test.step('Trigger "Request a Quote" action and validate exact endpoint routing', async () => {
      await mainPage.clickRequestQuote();
      await expect(page).toHaveURL(/\/rfq/);
    });

    // 3. Structural Audit of the Form Layout
    await test.step('Audit form section headings to ensure complete UI rendering', async () => {
      await expect(page.getByRole('heading', { name: 'Contact Information' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Company Information' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Service Requirements' })).toBeVisible();
    });

    // 4. Populate Form using DataFactory with custom Colombian localization
    await test.step('Populate full operational form with complex data matrix', async () => {
      await mainPage.fillFullQuoteForm(complexTestData);
    });

    // 5. 🚀 HANDLE DIALOG & SUBMIT: Intercept the native browser alert before clicking submit
    await test.step('Listen for native browser dialog and dispatch the form request', async () => {
      
      // Staff QE Best Practice: Register the event listener BEFORE the action triggers the dialog
      page.once('dialog', async dialog => {
        console.log(`[Browser Alert Captured]: ${dialog.message()}`);
        
        // Assert the exact text shown in the browser alert window
        expect(dialog.message()).toContain('Thank you for your request!');
        expect(dialog.message()).toContain('We will contact you within 24 hours.');
        
        // Dismiss the alert natively (clicks "Aceptar")
        await dialog.accept();
      });

      // Execute the form submission which brings up the alert
      await mainPage.submitQuoteForm();
    });

    // 6. Final State Assertion
    await test.step('Assert system processing completion and clean state', async () => {
      // Confirms the user remains successfully routed on the stable endpoint after alert submission
      await expect(page).toHaveURL(/\/rfq$/);
    });
  });
});