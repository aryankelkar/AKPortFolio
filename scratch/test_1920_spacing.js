const { chromium } = require('playwright');
const path = require('path');

const artDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';

async function test1920Spacing() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(7000);

  await page.screenshot({ path: path.join(artDir, 'verified_final_hero_1920.png') });
  console.log('Saved verified_final_hero_1920.png');

  const page1440 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page1440.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page1440.waitForTimeout(7000);

  await page1440.screenshot({ path: path.join(artDir, 'verified_final_hero_1440.png') });
  console.log('Saved verified_final_hero_1440.png');

  const h1_1440 = page1440.locator('h1[aria-label="Aryan Kelkar."]');
  await h1_1440.screenshot({ path: path.join(artDir, 'verified_final_hero_closeup.png') });
  console.log('Saved verified_final_hero_closeup.png');

  await browser.close();
}

test1920Spacing().catch(console.error);

