const { chromium } = require('playwright');

async function debugMobile() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  
  page.on('console', (msg) => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', (err) => console.error('PAGE ERROR:', err));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(6500);

  const status = await page.evaluate(() => {
    const bgSvg = document.querySelector('.hero-botanical-bg-layer');
    const flowers = document.querySelectorAll('.hero-botanical-bg-layer image');
    const stems = document.querySelectorAll('.hero-stem-curve');
    const topFlower = document.getElementById('flower-top-purple');
    return {
      hasBgSvg: !!bgSvg,
      flowerCount: flowers.length,
      stemCount: stems.length,
      topFlowerOpacity: topFlower ? window.getComputedStyle(topFlower).opacity : null,
      topFlowerTransform: topFlower ? window.getComputedStyle(topFlower).transform : null,
    };
  });

  console.log('Mobile debug status:', status);
  await browser.close();
}

debugMobile();

