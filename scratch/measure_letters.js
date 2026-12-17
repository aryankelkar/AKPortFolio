const { chromium } = require('playwright');

async function measureLetters() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(6500);

  const data = await page.evaluate(() => {
    const h1 = document.querySelector('h1[aria-label="Aryan Kelkar."]');
    const h1Rect = h1.getBoundingClientRect();
    const l1Spans = Array.from(h1.querySelectorAll('[data-text="ARYAN"] > span'));
    const l2Spans = Array.from(h1.querySelectorAll('[data-text="KELKAR."] > span'));

    const letterBoxes = {
      h1: { x: h1Rect.x, y: h1Rect.y, width: h1Rect.width, height: h1Rect.height },
      line1: l1Spans.map(s => {
        const r = s.getBoundingClientRect();
        return {
          text: s.innerText.trim(),
          x: r.x - h1Rect.x,
          y: r.y - h1Rect.y,
          w: r.width,
          h: r.height
        };
      }),
      line2: l2Spans.map(s => {
        const r = s.getBoundingClientRect();
        return {
          text: s.innerText.trim(),
          x: r.x - h1Rect.x,
          y: r.y - h1Rect.y,
          w: r.width,
          h: r.height
        };
      })
    };
    return letterBoxes;
  });

  console.log(JSON.stringify(data, null, 2));
  await browser.close();
}

measureLetters().catch(console.error);

