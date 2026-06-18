import { test, expect } from '@playwright/test';
import {LoginPage} from'../pages/login'

test('test', async ({ page }) => {


    const Login=new LoginPage(page)

    await Login.gotoLoginPage()
    await Login.login('premkumarrr0306@gmail.com', 'Premashi26')


    // await page.goto('https://frontend-dot-vvsi-exchange.el.r.appspot.com/login');
    // await page.getByRole('textbox', { name: 'Email or Mobile' }).click();
    // await page.getByRole('textbox', { name: 'Email or Mobile' }).fill('premkumarrr0306@gmail.com');
    // await page.getByRole('textbox', { name: 'Password' }).click();
    // await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
    // await page.getByRole('textbox', { name: 'Password' }).fill('P');
    // await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
    // await page.getByRole('textbox', { name: 'Password' }).fill('Premashi26');
    // await page.getByRole('button', { name: 'Sign In' }).click();
});