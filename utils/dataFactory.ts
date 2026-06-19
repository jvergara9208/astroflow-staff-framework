import { faker } from '@faker-js/faker';

export interface QuoteFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  industry: string;
  timeline: string;
  monthlyVolume: string;
  projectDetails: string;
}

export class DataFactory {
  /**
   * Generates a dynamic and randomized simulation payload for the quote form.
   * This mitigates the risk of unique record collisions during parallel CI/CD executions.
   */
  static generateComplexQuotePayload(): QuoteFormData {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    
    // 🚀 ALIGNED WITH THE REAL DOM: Exact visible text values from Astroflow's <select> dropdown
    const industries = [
      'E-Commerce & Retail',
      'Healthcare & Pharmaceuticals',
      'Automotive & Manufacturing',
      'Technology & Electronics',
      'Consumer Goods',
      'Food & Beverage',
      'Other'
    ];
    const randomIndustry = faker.helpers.arrayElement(industries);

    // Business Rule: Real Colombian mobile number generation
    // Valid prefixes in Colombia: 300, 301, 305, 310, 312, 315, 318, 320, 321, 350
    const colombianPrefixes = ['300', '301', '305', '310', '312', '315', '318', '320', '321', '350'];
    const randomPrefix = faker.helpers.arrayElement(colombianPrefixes);
    const remainingDigits = faker.string.numeric(7); 
    const colombianCellPhone = `${randomPrefix}${remainingDigits}`; // e.g., "3104567890"

    return {
      firstName: firstName,
      lastName: lastName,
      // Generates a clean corporate email structure combining the mock name
      email: faker.internet.email({ firstName: firstName, lastName: lastName, provider: 'astroflow-qa.com' }).toLowerCase(),
      // Injects the strictly formatted Colombian mobile phone number
      phone: colombianCellPhone,
      companyName: faker.company.name(), 
      industry: randomIndustry, // Sends the exact text string that Playwright will match in the UI dropdown
      timeline: 'Immediate (1-3 months)', 
      // Generates a realistic volume metric string (e.g., between 5,000 and 50,000)
      monthlyVolume: faker.number.int({ min: 5000, max: 50000 }).toString(),
      // Descriptive technical text injecting a mock short commit SHA for advanced tracing demonstration
      projectDetails: `Staff QE Automated Evaluation Suite. Core testing for ${faker.company.catchPhrase()}. Verification reference hash: ${faker.git.commitSha({ length: 8 })}.`
    };
  }
}