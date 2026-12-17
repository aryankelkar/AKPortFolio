const { chromium } = require('playwright');

async function test1920() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(7000);

  const info = await page.evaluate(() => {
    const red = document.querySelector('#flower-red');
    const blue = document.querySelector('#flower-blue');
    const topPurple = document.querySelector('#flower-top-purple');
    const lowPurple = document.querySelector('#flower-lower-purple');
    const h1 = document.querySelector('h1[aria-label="Aryan Kelkar."]');
    const svg = document.querySelector('svg[viewBox="0 0 960 460"]');

    return {
      h1Rect: h1 ? h1.getBoundingClientRect() : null,
      svgRect: svg ? svg.getBoundingClientRect() : null,
      red: red ? { opacity: window.getComputedStyle(red).opacity, transform: window.getComputedStyle(red).transform } : null,
      blue: blue ? { opacity: window.getComputedStyle(blue).opacity, transform: window.getComputedStyle(blue).transform } : null,
      topPurple: topPurple ? { opacity: window.getComputedStyle(topPurple).opacity, transform: window.getComputedStyle(topPurple).transform } : null,
      lowPurple: lowPurple ? { opacity: window.getComputedStyle(lowPurple).opacity, transform: window.getComputedStyle(lowPurple).transform } : null,
    };
  });

  console.log('1920 element info:', JSON.stringify(info, null, 2));
  await browser.close();
}

test1920().catch(console.error);

