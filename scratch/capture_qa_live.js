const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function capture() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000 ...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Wait for the full animation sequence to finish and settle (6.5 seconds)
  console.log('Waiting for animation to settle...');
  await page.waitForTimeout(6500);

  const outDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';

  // 1. Full 1440x900 viewport
  await page.screenshot({ path: path.join(outDir, 'live_qa_1440.png'), fullPage: false });
  console.log('Captured live_qa_1440.png');

  // 2. Closeup of H1 / HeroName
  const h1 = page.locator('h1[aria-label="Aryan Kelkar."]');
  if (await h1.count() > 0) {
    await h1.screenshot({ path: path.join(outDir, 'live_qa_h1_closeup.png') });
    console.log('Captured live_qa_h1_closeup.png');
  } else {
    const fallback = await page.$('h1');
    if (fallback) {
      await fallback.screenshot({ path: path.join(outDir, 'live_qa_h1_closeup.png') });
      console.log('Captured live_qa_h1_closeup via fallback');
    }
  }

  // 3. 1920x1080 viewport
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(outDir, 'live_qa_1920.png'), fullPage: false });
  console.log('Captured live_qa_1920.png');

  // 4. 768x1024 tablet
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(outDir, 'live_qa_768.png'), fullPage: false });
  console.log('Captured live_qa_768.png');

  // 5. 390x844 mobile
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(outDir, 'live_qa_mobile.png'), fullPage: false });
  console.log('Captured live_qa_mobile.png');

  await browser.close();
  console.log('All QA captures complete!');
}

capture().catch((err) => {
  console.error(err);
  process.exit(1);
});
