const { chromium } = require('playwright');
const path = require('path');

const outDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';

async function verifyPhases() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log('Navigating to http://localhost:3000 ...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Let's inspect the opacity and scale of each flower element during each exact timestamp
  // Timestamps:
  // 1.5s: DORMANT
  // 3.1s: STEM_GROWTH
  // 3.6s: BLOOM_TOP_PURPLE (only Top Purple should be open, Red/Blue/Low closed)
  // 4.0s: BLOOM_RED_SPIDER (Top Purple + Red open, Blue/Low closed)
  // 4.4s: BLOOM_BLUE_SPIDER (Top Purple + Red + Blue open, Low closed)
  // 4.9s: BLOOM_LOW_PURPLE (All 4 open)
  // 6.0s: FINAL_HERO (Fully settled)

  console.log('Reloading and checking phases...');
  await page.reload({ waitUntil: 'networkidle' });

  // 1. Dormant at 1.0s
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(outDir, 'phase_verified_0_dormant.png') });
  console.log('Captured phase_verified_0_dormant.png');

  // 2. Stem Growth at 3.1s (wait 2100ms)
  await page.waitForTimeout(2100);
  await page.screenshot({ path: path.join(outDir, 'phase_verified_1_stems.png') });
  console.log('Captured phase_verified_1_stems.png');

  // 3. Top Purple bloom at 3.6s (wait 500ms)
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, 'phase_verified_2_top_purple.png') });
  console.log('Captured phase_verified_2_top_purple.png');

  // 4. Red Spider bloom at 4.0s (wait 400ms)
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, 'phase_verified_3_red_spider.png') });
  console.log('Captured phase_verified_3_red_spider.png');

  // 5. Blue Spider bloom at 4.4s (wait 400ms)
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, 'phase_verified_4_blue_spider.png') });
  console.log('Captured phase_verified_4_blue_spider.png');

  // 6. Lower Purple bloom at 4.9s (wait 500ms)
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, 'phase_verified_5_lower_purple.png') });
  console.log('Captured phase_verified_5_lower_purple.png');

  // 7. Final settled at 6.2s (wait 1300ms)
  await page.waitForTimeout(1300);
  await page.screenshot({ path: path.join(outDir, 'phase_verified_6_final.png') });
  console.log('Captured phase_verified_6_final.png');

  const h1 = page.locator('h1[aria-label="Aryan Kelkar."]');
  if (await h1.count() > 0) {
    await h1.screenshot({ path: path.join(outDir, 'phase_verified_closeup.png') });
    console.log('Captured phase_verified_closeup.png');
  }

  await browser.close();
  console.log('Phase verification complete!');
}

verifyPhases().catch((err) => {
  console.error(err);
  process.exit(1);
});

