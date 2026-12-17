const { chromium } = require('playwright');
const path = require('path');

const outDir = path.join(__dirname, '..', 'scratch');

async function captureAllSettled() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  // 1920x1080
  const page1920 = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page1920.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page1920.waitForTimeout(9500);
  await page1920.screenshot({ path: path.join(outDir, 'live_settled_1920_full.png') });

  // 1440x900
  const page1440 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page1440.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page1440.waitForTimeout(9500);
  await page1440.screenshot({ path: path.join(outDir, 'live_settled_1440_full.png') });

  await browser.close();
  console.log('Saved 1920 and 1440 full settled screenshots!');
}

captureAllSettled().catch(console.error);
