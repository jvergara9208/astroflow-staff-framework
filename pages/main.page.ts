import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { QuoteFormData } from '../utils/dataFactory';

export class MainPage extends BasePage {
  // Navigation and structural locators
  private readonly requestQuoteBtn: Locator;
  private readonly contactHeading: Locator;
  
  // Form input fields
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly phoneInput: Locator;
  private readonly companyInput: Locator;
  private readonly volumeInput: Locator;
  private readonly detailsTextArea: Locator;
  private readonly submitBtn: Locator;
  
  // Strict dropdown selectors (Native Selects)
  private readonly industrySelect: Locator;
  private readonly timelineInput: Locator;
  
  // Operational checkboxes
  private readonly warehousingCheckbox: Locator;

  constructor(page: Page) {
    super(page);
    // 1. Scoped hierarchical selector targeting the main navigation header
    this.requestQuoteBtn = page.locator('header a[href="/rfq"]').first();

    // 2. Core heading element used for viewport scroll management
    this.contactHeading = page.getByRole('heading', { name: 'Contact Information' });

    // 3. Form input fields mapped from the live DOM structure
    this.firstNameInput = page.locator('input[name*="first"], #firstName');
    this.lastNameInput = page.locator('input[name*="last"], #lastName');
    this.emailInput = page.locator('input[type="email"], #email');
    this.phoneInput = page.locator('input[type="tel"], input[name*="phone"], #phone');
    this.companyInput = page.locator('input[name*="company"], #companyName');
    
    // 🚀 ULTRA-STRICT SELECTORS: Resolved duplicate nodes in DOM to satisfy Strict Mode
    this.industrySelect = page.locator('select#industry'); 
    this.timelineInput = page.locator('select#timeline');
    
    // 🚀 FIXED: Specific ID selector to bypass duplicate text matches (e.g., footer links)
    this.warehousingCheckbox = page.locator('input#warehousing, label[for="warehousing"]');

    this.volumeInput = page.getByPlaceholder('e.g., 10,000 units');
    this.detailsTextArea = page.getByPlaceholder(/please provide details/i);
    
    // Green main submit action button: "Submit Request"
    this.submitBtn = page.getByRole('button', { name: /submit request/i });
  }

  async navigateToHome(): Promise<void> {
    await this.page.goto('/');
  }

  async clickRequestQuote(): Promise<void> {
    await this.clickElement(this.requestQuoteBtn);
  }

  async fillFullQuoteForm(data: QuoteFormData): Promise<void> {
    // Viewport control: Explicitly scrolls into view to stabilize the UI layout before typing
    await this.contactHeading.scrollIntoViewIfNeeded();
    
    // Sequential data ingestion from DataFactory payload
    await this.fillField(this.firstNameInput, data.firstName);
    await this.fillField(this.lastNameInput, data.lastName);
    await this.fillField(this.emailInput, data.email);
    
    // Injects the strictly formatted Colombian mobile number
    await this.fillField(this.phoneInput, data.phone);
    
    await this.fillField(this.companyInput, data.companyName);
    
    // Native dropdown select interactions matching exact text labels
    await this.industrySelect.selectOption({ label: data.industry });
    
    // 🚀 FIXED: Toggle the targeted operational requirement node safely using .first()
    await this.warehousingCheckbox.first().click();
    
    // Selects the Timeline dropdown option by physical index to bypass special character parsing
    await this.timelineInput.selectOption({ index: 1 });
    
    // Final text blocks ingestion
    await this.fillField(this.volumeInput, data.monthlyVolume);
    await this.fillField(this.detailsTextArea, data.projectDetails);
  }

  async submitQuoteForm(): Promise<void> {
    await this.clickElement(this.submitBtn);
  }
}