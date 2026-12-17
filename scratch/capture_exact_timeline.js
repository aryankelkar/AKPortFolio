const { chromium } = require('playwright');
const path = require('path');

const artDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';

async function captureExactTimeline() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log('Navigating to http://localhost:3000...');
  const startNav = Date.now();
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

  // Helper to wait until exact elapsed ms from startNav
  async function waitTarget(targetMs) {
    const elapsed = Date.now() - startNav;
    const remaining = targetMs - elapsed;
    if (remaining > 0) {
      await page.waitForTimeout(remaining);
    }
  }

  // 1. Phase 08: Name complete (clean typography, no flowers) at 3800ms
  await waitTarget(3800);
  await page.screenshot({ path: path.join(artDir, 'realtime_08_clean_typography.png') });
  console.log('Captured realtime_08_clean_typography.png');

  // 2. Phase 09: Floral emergence (stems & closed buds) at 4600ms
  await waitTarget(4600);
  await page.screenshot({ path: path.join(artDir, 'realtime_09_stems_emerging.png') });
  console.log('Captured realtime_09_stems_emerging.png');

  // 3. Phase 10: First blooms (purple lilies blooming) at 5200ms
  await waitTarget(5200);
  await page.screenshot({ path: path.join(artDir, 'realtime_10_first_blooms.png') });
  console.log('Captured realtime_10_first_blooms.png');

  // 4. Phase 11: Entanglement (spider lilies blooming + foreground intertwining) at 5900ms
  await waitTarget(5900);
  await page.screenshot({ path: path.join(artDir, 'realtime_11_entanglement.png') });
  console.log('Captured realtime_11_entanglement.png');

  // 5. Phase 12: Settled Hero (final masterpiece) at 7200ms
  await waitTarget(7200);
  await page.screenshot({ path: path.join(artDir, 'realtime_12_settled_hero_1440.png') });
  console.log('Captured realtime_12_settled_hero_1440.png');

  const h1 = page.locator('h1[aria-label="Aryan Kelkar."]');
  await h1.screenshot({ path: path.join(artDir, 'realtime_12_settled_hero_closeup.png') });
  console.log('Captured realtime_12_settled_hero_closeup.png');

  await browser.close();
}

captureExactTimeline().catch(console.error);

