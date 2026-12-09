import { test, expect } from "@playwright/test";

const loginData: string[][] = [
    ['sundar@gmsil.com', 'test@123', 'Valid'],
    ['abc@gmail.com', 'abc@123', 'Invalid'],
    ['xyz@gmail.com', 'xyz@123', 'Invalid'],
    ['validuser@gmail.com', 'vus@456', 'invalid'],
    ["", "", 'Invalid']
];

test.describe('Multi Login Test', async () => {

    for (const [email, password, validity] of loginData) {
        test(`login with ${email} and ${validity}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");

            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(email);
            await page.locator('input[value="Log in"]').click();

            if(validity.toLowerCase() === 'valid') {
                const logoutLink = page.locator('.ico-logout');
                await expect(logoutLink).toBeVisible({timeout: 5000});
            } else {
                const errorMsg = page.locator('.message-error');
                await expect(errorMsg).toBeVisible({timeout: 5000});

                await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
            }

        });
    }
});


