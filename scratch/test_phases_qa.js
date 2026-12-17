const { chromium } = require('playwright');
const path = require('path');

const outDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';

async function testPhases() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log('Navigating to http://localhost:3000 ...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // 1. Initial Dormant State (around 1.5s: typography is appearing, ZERO botanical artwork)
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, 'phase_01_dormant.png') });
  console.log('Captured phase_01_dormant.png');

  // 2. Stem Growth Phase (around 3.5s: stems are drawing along natural paths)
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(outDir, 'phase_02_stem_growth.png') });
  console.log('Captured phase_02_stem_growth.png');

  // 3. Bloom Top Purple Lily (around 4.0s: first flower blooms)
  await page.waitForTimeout(550);
  await page.screenshot({ path: path.join(outDir, 'phase_03_top_purple_bloom.png') });
  console.log('Captured phase_03_top_purple_bloom.png');

  // 4. Bloom Red Spider Lily (around 4.45s: second flower blooms)
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(outDir, 'phase_04_red_spider_bloom.png') });
  console.log('Captured phase_04_red_spider_bloom.png');

  // 5. Bloom Blue Spider Lily (around 4.85s: third flower blooms)
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, 'phase_05_blue_spider_bloom.png') });
  console.log('Captured phase_05_blue_spider_bloom.png');

  // 6. Bloom Lower Purple Lily (around 5.3s: fourth flower blooms & foreground accents lock in)
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(outDir, 'phase_06_lower_purple_bloom.png') });
  console.log('Captured phase_06_lower_purple_bloom.png');

  // 7. Final Settled State (around 6.5s: fully settled living masterpiece)
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(outDir, 'phase_07_final_settled_1440.png') });
  console.log('Captured phase_07_final_settled_1440.png');

  const h1 = page.locator('h1[aria-label="Aryan Kelkar."]');
  if (await h1.count() > 0) {
    await h1.screenshot({ path: path.join(outDir, 'phase_07_final_closeup_1440.png') });
    console.log('Captured phase_07_final_closeup_1440.png');
  }

  // 8. 1920x1080 Viewport
  const page1920 = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page1920.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page1920.waitForTimeout(6500);
  await page1920.screenshot({ path: path.join(outDir, 'phase_08_final_settled_1920.png') });
  console.log('Captured phase_08_final_settled_1920.png');
  await page1920.close();

  await browser.close();
  console.log('All phase captures finished successfully!');
}

testPhases().catch((err) => {
  console.error(err);
  process.exit(1);
});

