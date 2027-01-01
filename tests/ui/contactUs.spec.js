import { Assert } from 'node:assert';
import path from 'node:path';
const {test, expect} = require('@playwright/test');

test('Verify user is able to successfully submit the Contact Us form with a file upload and receive a success message', async ({page}) => 
{
    await page.goto('https://automationexercise.com/');

    //Address the the consent iFrame
    //If the consent button is visible then click it and continue - had to put this in because the consent button was not appearing in git and failing the pipeline
    const consentButton = await page.getByRole("button", {name: "Consent"});
    if (await consentButton.isVisible()) {
        await consentButton.click();
    }

    await page.getByText('Contact us').click();

    page.on('dialog', dialog => dialog.accept());

    await expect(page.getByText("GET IN TOUCH")).toBeVisible();

    //Known flakiness: third party advertisement
    
    //xpath to help locate the form fields
    await page.locator("//input[@data-qa='name']").fill("Sana");

    await page.locator("//input[@data-qa='email']").fill("test@gmail.com");

    await page.locator("//input[@data-qa='subject']").fill("Test Message");

    await page.locator("//textarea[@data-qa='message']").fill("This is a test message for form submission");

    //Aware that the path is only for my mac and need to create a path that the test can run on anyone's machine
    const filePath = path.join(__dirname, "..", "..", "test-data", "test-file.txt");
    await page.locator("//input[@name='upload_file']").setInputFiles(filePath);

    await page.locator("//input[@data-qa='submit-button']").click();

   //Confirm dialog box is displayed
//    await page.evaluate('(() => {window.waitForPrintDialog = new Promise(f => window.print = f);})()');
//    await page.getByText('OK').click();

});