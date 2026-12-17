const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000');
  await page.waitForTimeout(6200);

  const wrapper = await page.$('h1[aria-label="Aryan Kelkar."] > span:nth-of-type(2)');
  const svg = await page.$('h1[aria-label="Aryan Kelkar."] svg');
  const line1 = await page.$('h1[aria-label="Aryan Kelkar."] [data-text="ARYAN"]');
  const line2 = await page.$('h1[aria-label="Aryan Kelkar."] [data-text="KELKAR."]');

  console.log('wrapper:', await wrapper.boundingBox());
  console.log('line1:', await line1.boundingBox());
  console.log('line2:', await line2.boundingBox());
  console.log('svg:', await svg.boundingBox());

  await browser.close();
})().catch(console.error);
