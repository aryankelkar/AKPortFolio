const { chromium } = require('playwright');

async function testFontLoaded() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  const result = await page.evaluate(() => {
    const fonts = [];
    document.fonts.forEach((f) => {
      fonts.push({ family: f.family, style: f.style, weight: f.weight, status: f.status });
    });
    return fonts;
  });

  console.log('Loaded fonts:', result);
  await browser.close();
}

testFontLoaded();

