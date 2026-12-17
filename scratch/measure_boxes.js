const { chromium } = require('playwright');

async function measureText() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(6500);

  const rects = await page.evaluate(() => {
    const h1 = document.querySelector('h1[aria-label="Aryan Kelkar."]');
    const l1 = document.querySelector('[data-text="ARYAN"]');
    const l2 = document.querySelector('[data-text="KELKAR."]');
    const wrapper = h1.querySelector('.inline-block.relative');

    const getR = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    };

    return {
      h1: getR(h1),
      wrapper: getR(wrapper),
      line1: getR(l1),
      line2: getR(l2),
    };
  });

  console.log('Measured boxes:', rects);
  await browser.close();
}

measureText();

