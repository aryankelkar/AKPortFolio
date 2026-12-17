const { chromium } = require('playwright');
const path = require('path');

async function capture() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log('Navigating to http://localhost:3000 ...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  console.log('Waiting for animation to complete and settle...');
  await page.waitForTimeout(6500);

  const outDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';
  
  await page.screenshot({ path: path.join(outDir, 'live_qa_entangled_1440.png'), fullPage: false });
  console.log('Captured live_qa_entangled_1440.png');

  const h1 = page.locator('h1[aria-label="Aryan Kelkar."]');
  if (await h1.count() > 0) {
    await h1.screenshot({ path: path.join(outDir, 'live_qa_entangled_closeup.png') });
    console.log('Captured live_qa_entangled_closeup.png');
  }

  await browser.close();
  console.log('Done!');
}

capture().catch((err) => {
  console.error(err);
  process.exit(1);
});

