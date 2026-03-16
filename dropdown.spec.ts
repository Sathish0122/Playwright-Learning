import { chromium, test } from "@playwright/test";

test("practise dropdown", async()=>{
    const broswer = await chromium.launch();
    const broswerContext = await broswer.newContext();
    const page = await broswerContext.newPage();
    await page.goto("https://practice.expandtesting.com/dropdown");
    const ddEle = page.locator("#dropdown > option")
    const ddEleText = await page.locator("#dropdown > option").allInnerTexts()
    const count = await ddEle.count();
    console.log(count)
    console.log(ddEleText)
    await page.selectOption("#dropdown", {value: "1"});
    await page.waitForTimeout(3000)
    await page.selectOption("#dropdown", {label: "Option 2"});
    await page.waitForTimeout(3000)
    await page.selectOption("#dropdown", {index:1});
    await page.waitForTimeout(3000)
    const countryddle= page.locator("select[id='country'] > option")
    const count2 = await countryddle.count();
    console.log(count2)
    
   
})