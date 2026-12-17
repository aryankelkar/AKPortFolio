const { chromium } = require('playwright');
const path = require('path');

const artDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';

async function runQA() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  // 1. Desktop 1440x900
  console.log('Capturing 1440x900...');
  const page1440 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page1440.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page1440.waitForTimeout(7000); // Wait for full GSAP bloom & settle

  await page1440.screenshot({ path: path.join(artDir, 'qa_master_hero_1440.png') });
  const h1_1440 = page1440.locator('h1[aria-label="Aryan Kelkar."]');
  await h1_1440.screenshot({ path: path.join(artDir, 'qa_master_hero_closeup.png') });
  console.log('Saved qa_master_hero_1440.png and qa_master_hero_closeup.png');

  // 2. Desktop 1920x1080
  console.log('Capturing 1920x1080...');
  const page1920 = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page1920.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page1920.waitForTimeout(7000);
  await page1920.screenshot({ path: path.join(artDir, 'qa_master_hero_1920.png') });
  console.log('Saved qa_master_hero_1920.png');

  // 3. Tablet 768x1024
  console.log('Capturing 768x1024...');
  const page768 = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  await page768.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page768.waitForTimeout(7000);
  await page768.screenshot({ path: path.join(artDir, 'qa_master_hero_768.png') });
  console.log('Saved qa_master_hero_768.png');

  // 4. Mobile 390x844
  console.log('Capturing 390x844...');
  const pageMobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await pageMobile.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await pageMobile.waitForTimeout(7000);
  await pageMobile.screenshot({ path: path.join(artDir, 'qa_master_hero_mobile.png') });
  console.log('Saved qa_master_hero_mobile.png');

  await browser.close();
}

runQA().catch(console.error);

