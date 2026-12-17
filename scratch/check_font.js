const { chromium } = require('playwright');

async function checkFont() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  const info = await page.evaluate(() => {
    const h1 = document.querySelector('h1[aria-label="Aryan Kelkar."]');
    if (!h1) return 'H1 not found';
    const char = h1.querySelector('.inline-block span');
    const h1Style = window.getComputedStyle(h1);
    const charStyle = char ? window.getComputedStyle(char) : null;
    return {
      h1FontFamily: h1Style.fontFamily,
      h1FontStyle: h1Style.fontStyle,
      h1FontWeight: h1Style.fontWeight,
      charFontFamily: charStyle ? charStyle.fontFamily : null,
      charFontStyle: charStyle ? charStyle.fontStyle : null,
      charFontWeight: charStyle ? charStyle.fontWeight : null,
    };
  });

  console.log('Font inspection:', info);
  await browser.close();
}

checkFont();

