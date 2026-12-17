const { chromium } = require('playwright');
const path = require('path');

const outDir = path.join(__dirname, '..', 'scratch');

async function capturePhases() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

  // Phase 08: Name complete, clean typography (around 3.4s)
  await page.waitForTimeout(3400);
  await page.screenshot({ path: path.join(outDir, 'live_phase08_name_complete.png') });
  console.log('Captured live_phase08_name_complete.png');

  // Phase 09: Floral emergence (around 3.8s)
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, 'live_phase09_floral_emergence.png') });
  console.log('Captured live_phase09_floral_emergence.png');

  // Phase 10: First blooms (around 4.3s)
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, 'live_phase10_first_blooms.png') });
  console.log('Captured live_phase10_first_blooms.png');

  // Phase 11: Entanglement (around 4.9s)
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(outDir, 'live_phase11_entanglement.png') });
  console.log('Captured live_phase11_entanglement.png');

  // Phase 12: Final Hero settled (after 6.0s)
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, 'live_phase12_hero_1440.png') });
  console.log('Captured live_phase12_hero_1440.png');

  const h1 = page.locator('h1[aria-label="Aryan Kelkar."]');
  if (await h1.count() > 0) {
    await h1.screenshot({ path: path.join(outDir, 'live_phase12_hero_closeup.png') });
    console.log('Captured live_phase12_hero_closeup.png');
  }

  // 1920x1080 Viewport
  const page1920 = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page1920.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page1920.waitForTimeout(6200);
  await page1920.screenshot({ path: path.join(outDir, 'live_phase12_hero_1920.png') });
  console.log('Captured live_phase12_hero_1920.png');

  // Mobile Viewport (390x844)
  const pageMobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await pageMobile.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await pageMobile.waitForTimeout(6200);
  await pageMobile.screenshot({ path: path.join(outDir, 'live_phase12_hero_mobile.png') });
  console.log('Captured live_phase12_hero_mobile.png');

  await browser.close();
}

capturePhases().catch(console.error);

