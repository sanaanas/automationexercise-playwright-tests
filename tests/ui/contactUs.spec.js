const {test, expect} = require('@playwright/test');
import path from 'node:path';

test('Verify user is able to successfully submit the Contact Us form with a file upload and receive a success message', async ({page}) => 
{
    await page.goto('https://automationexercise.com/');

    //Address the the consent iFrame
    await page.getByRole("button", {name: "Consent"}).click();

    await page.getByText('Contact us').click();

    await expect(page.getByText("GET IN TOUCH")).toBeVisible();

    //xpath to help locate the form fields
    await page.locator("//input[@data-qa='name']").fill("Sana");

    await page.locator("//input[@data-qa='email']").fill("test@gmail.com");

    await page.locator("//input[@data-qa='subject']").fill("Test Message");

    await page.locator("//textarea[@data-qa='message']").fill("This is a test message for form submission");

    await page.locator("//input[@name='upload_file']").setInputFiles("/Users/sananawaz/Documents/playright-mag/test-data/test-file.txt");

    await page.locator("//input[@data-qa='submit-button']").click();

});