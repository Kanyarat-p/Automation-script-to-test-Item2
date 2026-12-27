import { test, expect } from '@playwright/test';
import { LoginPage } from './Login_page.js';

const LOGIN_URL = 'http://the-internet.herokuapp.com/login';

test.describe('Login Test Scenarios', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(page).toHaveURL(LOGIN_URL);
  });

  test('Login success', async ({ page }) => {
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    await expect(page).toHaveURL(/\/secure/);
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    await expect(page.locator('h2')).toContainText('Secure Area');
    await expect(page.locator('.subheader')).toContainText('Welcome to the Secure Area. When you are done click logout below.');
    await page.screenshot({ path: 'screenshot-login-success_in.png' });
    await page.click('a[href="/logout"]');
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
    await page.screenshot({ path: 'screenshot-login-success_out.png' });
  });

  test('Login failed - Password incorrect', async ({ page }) => {
    await loginPage.login('tomsmith', 'Password!');

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
    
    await page.screenshot({ path: 'screenshot-login-failed-password.png' });
  });

  test('Login failed - Username not found', async ({ page }) => {
    await loginPage.login('tomholland', 'Password!');

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');
    await page.screenshot({ path: 'screenshot-login-failed-username.png' });
  });
});