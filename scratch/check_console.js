const { chromium } = require('playwright');

async function checkConsole() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  
  // Track phases for 8 seconds
  const start = Date.now();
  while (Date.now() - start < 8500) {
    const phaseInfo = await page.evaluate(() => {
      const h1 = document.querySelector('h1[aria-label="Aryan Kelkar."]');
      const bgLayer = h1?.querySelector('.hero-botanical-bg-layer');
      const fgLayer = h1?.querySelector('.hero-botanical-fg-layer');
      return {
        hasBg: !!bgLayer,
        hasFg: !!fgLayer,
      };
    });
    console.log(`[${((Date.now() - start)/1000).toFixed(2)}s] bg: ${phaseInfo?.hasBg}, fg: ${phaseInfo?.hasFg}`);
    await page.waitForTimeout(400);
  }

  await browser.close();
}

checkConsole().catch(console.error);

