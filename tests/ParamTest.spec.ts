// https://demowebshop.tricentis.com/

import {test, expect} from "@playwright/test";

// testdata
const searchItems : string[] = ['laptop', 'Gift card', 'smartphone', 'monitor'];

// for of loop:

// for(const item of searchItems) {

//     test(`login test with ${item}`, async({page}) => {
//         await page.goto("https://demowebshop.tricentis.com/");

//         await page.locator('#small-searchterms').fill(item);

//         await page.locator('input[value="Search"]').click();

//         await expect.soft(page.locator('.product-title a').nth(0)).toContainText(item, {ignoreCase:true});

//     });

// }

//  for-each function
test.describe("searching items", async() => {
    searchItems.forEach((item) => {
        test(`login test with ${item}`, async({page}) => {
            await page.goto("https://demowebshop.tricentis.com/");

            await page.locator('#small-searchterms').fill(item);

            await page.locator('input[value="Search"]').click();

            await expect.soft(page.locator('.product-title a').nth(0)).toContainText(item, {ignoreCase:true});

        });
    });
});

