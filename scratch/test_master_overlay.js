const { chromium } = require('playwright');
const path = require('path');

async function testMasterOverlay() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,600;1,6..96,700&display=swap" rel="stylesheet">
      <style>
        body {
          margin: 0;
          background: #0b0714 url('/images/botanical/reference_hero_target.jpg') no-repeat center center;
          background-size: cover;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
        }
      </style>
    </head>
    <body>
    </body>
    </html>
  `;

  // We want to compare the master artwork geometry with reference_hero_target.jpg geometry
  await page.setContent(html);
  await page.screenshot({ path: path.join(__dirname, 'inspect_ref.png') });
  await browser.close();
}

testMasterOverlay();

