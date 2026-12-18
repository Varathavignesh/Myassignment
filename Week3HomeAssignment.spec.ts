
import { test, expect } from '@playwright/test';

// Salesforce test credentials
// const username = process.env.SF_USERNAME!;
// const password = process.env.SF_PASSWORD!;
// const invalidPassword = 'WrongPassword123!';

test.describe('Salesforce Login Automation - Week 3', () => {

  // Step 1: Launch Salesforce login page
  test.beforeEach(async ({ page }) => {
    await page.goto('https://sauce-demo.myshopify.com/account/login');

    await expect(page.locator('#username')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#Login')).toBeVisible();
  });

  // TC01: Verify Salesforce login page
  test('TC01 - Verify Salesforce Login Page', async ({ page }) => {

    await expect(page.locator('#username')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#Login')).toBeVisible();

    console.log('Salesforce login page displayed successfully');
  });

  // TC02: Verify Remember Me checkbox
  test('TC02 - Verify Remember Me Checkbox', async ({ page }) => {

    await expect(page.locator('#rememberUn')).toBeVisible();

    console.log('Remember Me checkbox is displayed');
  });

  // TC03: Verify Forgot Your Password link
  test('TC03 - Verify Forgot Password Link', async ({ page }) => {

    await expect(page.locator('#forgot_password_link')).toBeVisible();

    console.log('Forgot Your Password link is displayed');
  });

  // TC04: Verify Use Custom Domain option
  test('TC04 - Verify Use Custom Domain Option', async ({ page }) => {

    await expect(page.locator('#use_custom_domain')).toBeVisible();

    console.log('Use Custom Domain option is displayed');
  });

  // TC05: Login with valid credentials
  test('TC05 - Login with Valid Salesforce Credentials', async ({ page }) => {

    await expect(page.locator('#username')).toBeVisible();

    await page.locator('#username').fill("Augtrip01@gmail.com");
    await page.locator('#password').fill("Admin@1234");

    await page.locator('#Login').click();

    console.log('Valid credentials submitted');

    // Complete MFA manually if Salesforce prompts for verification.
    // Wait for Lightning application navigation.
    await page.locator('one-appnav').waitFor({
      state: 'visible',
      timeout: 120000
    });

    await expect(page.locator('one-appnav')).toBeVisible();

    console.log('Salesforce login successful');

    // TC06: Logout from Salesforce
    await page.goto('https://sauce-demo.myshopify.com/account/login');

    await expect(page.locator('#username')).toBeVisible({
      timeout: 30000
    });

    console.log('Salesforce logout successful');
  });

  // TC07: Login with invalid password
  test('TC07 - Login with Invalid Password', async ({ page }) => {

    await page.locator('#username').fill("Augtrip01@gmail.com");
    await page.locator('#password').fill("!qwerty");

    await page.locator('#Login').click();

    // Verify error message
    const errorMessage = page.locator('#error');

    await expect(errorMessage).toBeVisible({
      timeout: 30000
    });

    await expect(errorMessage).not.toBeEmpty();

    console.log('Invalid login rejected successfully');

    console.log(
      'Error message:',
      await errorMessage.innerText()
    );
  });

});
