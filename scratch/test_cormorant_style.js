const { chromium } = require('playwright');
const path = require('path');

async function testStyle() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,600;1,6..96,700;1,6..96,800&family=Cormorant+Garamond:ital,wght@1,500;1,600;1,700&family=Playfair+Display:ital,wght@1,600;1,700&display=swap" rel="stylesheet">
      <style>
        body {
          background: #090514;
          margin: 0;
          padding: 60px;
          display: flex;
          flex-direction: column;
          gap: 60px;
          color: white;
        }

        .title-block {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          line-height: 0.88;
        }

        .line1 {
          font-size: 110px;
          font-style: italic;
          letter-spacing: 0.04em;
          background: linear-gradient(180deg, #FFFFFF 0%, #FAF5FF 45%, #D8CEF6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 2px 10px rgba(255,255,255,0.4)) drop-shadow(0 0 25px rgba(168,85,247,0.35));
        }

        .line2 {
          font-size: 110px;
          font-style: italic;
          letter-spacing: 0.04em;
          background: linear-gradient(180deg, #FFFFFF 0%, #E9D5FF 30%, #C084FC 70%, #9333EA 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 2px 12px rgba(192,132,252,0.5)) drop-shadow(0 0 35px rgba(147,51,234,0.45));
        }

        .dot {
          display: inline-block;
          width: 0.22em;
          height: 0.22em;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 35%, #FFFFFF 0%, #E9D5FF 40%, #A855F7 80%, #7E22CE 100%);
          box-shadow: 0 0 16px #D8B4FE, 0 0 30px #A855F7;
          margin-left: 0.08em;
          vertical-align: baseline;
          transform: translateY(-0.05em);
        }
      </style>
    </head>
    <body>
      <div>
        <div style="font-family: monospace; color: #a855f7; margin-bottom: 10px;">Bodoni Moda Italic 700:</div>
        <div class="title-block" style="font-family: 'Bodoni Moda', serif; font-weight: 700;">
          <div class="line1">ARYAN</div>
          <div class="line2">KELKAR<span class="dot"></span></div>
        </div>
      </div>

      <div>
        <div style="font-family: monospace; color: #a855f7; margin-bottom: 10px;">Cormorant Garamond Italic 700:</div>
        <div class="title-block" style="font-family: 'Cormorant Garamond', serif; font-weight: 700;">
          <div class="line1">ARYAN</div>
          <div class="line2">KELKAR<span class="dot"></span></div>
        </div>
      </div>

      <div>
        <div style="font-family: monospace; color: #a855f7; margin-bottom: 10px;">Playfair Display Italic 700:</div>
        <div class="title-block" style="font-family: 'Playfair Display', serif; font-weight: 700;">
          <div class="line1">ARYAN</div>
          <div class="line2">KELKAR<span class="dot"></span></div>
        </div>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(__dirname, 'test_cormorant_style.png') });
  await browser.close();
  console.log('Style comparison captured');
}

testStyle();

