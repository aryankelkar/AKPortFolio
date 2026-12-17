const { chromium } = require('playwright');
const path = require('path');

async function testFonts() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1200, height: 1200 } });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,400..900&family=Cormorant+Garamond:ital,wght@1,400;1,600;1,700&family=Playfair+Display:ital,wght@1,400;1,700&family=Cinzel:wght@700&display=swap" rel="stylesheet">
      <style>
        body { background: #0c0817; color: white; padding: 40px; font-size: 64px; }
        .row { margin-bottom: 40px; }
        .label { font-size: 18px; color: #a855f7; margin-bottom: 8px; font-family: monospace; }
        .bodoni { font-family: 'Bodoni Moda', serif; font-style: italic; }
        .cormorant { font-family: 'Cormorant Garamond', serif; font-style: italic; }
        .playfair { font-family: 'Playfair Display', serif; font-style: italic; }
      </style>
    </head>
    <body>
      <div class="row">
        <div class="label">Bodoni Moda Italic 600:</div>
        <div class="bodoni" style="font-weight: 600;">ARYAN<br>KELKAR.</div>
      </div>
      <div class="row">
        <div class="label">Cormorant Garamond Italic 700:</div>
        <div class="cormorant" style="font-weight: 700;">ARYAN<br>KELKAR.</div>
      </div>
      <div class="row">
        <div class="label">Playfair Display Italic 700:</div>
        <div class="playfair" style="font-weight: 700;">ARYAN<br>KELKAR.</div>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(__dirname, 'test_font_comparison.png') });
  await browser.close();
  console.log('Font comparison captured');
}

testFonts();

