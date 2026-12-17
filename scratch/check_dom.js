const { chromium } = require('playwright');
const path = require('path');

async function checkDOM() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Wait 6 seconds for 12-phase animation to settle
  await page.waitForTimeout(6500);

  const heroNameBBox = await page.evaluate(() => {
    const el = document.querySelector('h1[aria-label="Aryan Kelkar."]');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const line1 = el.querySelector('[data-text="ARYAN"]')?.getBoundingClientRect();
    const line2 = el.querySelector('[data-text="KELKAR."]')?.getBoundingClientRect();
    return {
      h1: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
      line1: line1 ? { x: line1.x, y: line1.y, width: line1.width, height: line1.height } : null,
      line2: line2 ? { x: line2.x, y: line2.y, width: line2.width, height: line2.height } : null,
    };
  });

  console.log('DOM Boxes:', JSON.stringify(heroNameBBox, null, 2));

  await page.screenshot({ path: path.join(__dirname, 'current_settled_1440.png') });
  console.log('Screenshot saved to scratch/current_settled_1440.png');

  // Also take closeup of H1
  const h1 = page.locator('h1[aria-label="Aryan Kelkar."]');
  if (await h1.count() > 0) {
    await h1.screenshot({ path: path.join(__dirname, 'current_h1_closeup.png') });
    console.log('H1 screenshot saved to scratch/current_h1_closeup.png');
  }

  await browser.close();
}

checkDOM().catch(console.error);
