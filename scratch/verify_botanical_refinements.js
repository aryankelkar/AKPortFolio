const { chromium } = require('playwright');
const path = require('path');

const outDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';

async function runVisualQA() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  // Helper to wait until FINAL_HERO settles
  async function waitForSettled(page) {
    await page.waitForFunction(() => {
      const el = document.querySelector('#flower-lower-purple');
      if (!el) return false;
      return window.getComputedStyle(el).opacity === '1';
    }, { timeout: 12000 });
    // Additional grace period for settled diamond glints
    await page.waitForTimeout(1000);
  }

  // 1. 1440x900 Desktop Viewport
  const page1440 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  console.log('Navigating 1440x900 ...');
  await page1440.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await waitForSettled(page1440);

  // Capture hero section (left column + botanical artwork with generous padding)
  const heroLeft1440 = await page1440.$('section.relative');
  if (heroLeft1440) {
    const box = await heroLeft1440.boundingBox();
    if (box) {
      await page1440.screenshot({
        path: path.join(outDir, 'botanical_hero_settled_1440.png'),
        clip: {
          x: Math.max(0, box.x),
          y: Math.max(0, box.y),
          width: 1440,
          height: Math.min(box.height, 880)
        }
      });
      console.log('Saved botanical_hero_settled_1440.png');
    }
  }

  // Close-up crop of ARYAN KELKAR title artwork with generous padding so left/right flowers are fully included
  const h1_1440 = await page1440.$('h1[aria-label="Aryan Kelkar."]');
  if (h1_1440) {
    const box = await h1_1440.boundingBox();
    if (box) {
      await page1440.screenshot({
        path: path.join(outDir, 'botanical_closeup_1440.png'),
        clip: {
          x: Math.max(0, box.x - 70),
          y: Math.max(0, box.y - 60),
          width: box.width + 150,
          height: box.height + 120
        }
      });
      console.log('Saved botanical_closeup_1440.png');
    }
  }

  // 2. 1920x1080 Desktop Viewport
  const page1920 = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  console.log('Navigating 1920x1080 ...');
  await page1920.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await waitForSettled(page1920);

  const hero1920 = await page1920.$('section.relative');
  if (hero1920) {
    const box = await hero1920.boundingBox();
    if (box) {
      await page1920.screenshot({
        path: path.join(outDir, 'botanical_hero_settled_1920.png'),
        clip: {
          x: Math.max(0, box.x),
          y: Math.max(0, box.y),
          width: 1920,
          height: Math.min(box.height, 980)
        }
      });
      console.log('Saved botanical_hero_settled_1920.png');
    }
  }

  const h1_1920 = await page1920.$('h1[aria-label="Aryan Kelkar."]');
  if (h1_1920) {
    const box = await h1_1920.boundingBox();
    if (box) {
      await page1920.screenshot({
        path: path.join(outDir, 'botanical_closeup_1920.png'),
        clip: {
          x: Math.max(0, box.x - 80),
          y: Math.max(0, box.y - 70),
          width: box.width + 160,
          height: box.height + 140
        }
      });
      console.log('Saved botanical_closeup_1920.png');
    }
  }

  await browser.close();
  console.log('Visual QA captures completed.');
}

runVisualQA().catch(console.error);
