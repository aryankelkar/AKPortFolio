const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

async function testGrid() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  // Test variations of left, top, width, height
  const variations = [
    { id: 'v1', left: '-25%', top: '-42%', width: '154%', height: '180%' },
    { id: 'v2', left: '-27%', top: '-44%', width: '158%', height: '184%' },
    { id: 'v3', left: '-23%', top: '-40%', width: '152%', height: '176%' },
    { id: 'v4', left: '-26%', top: '-38%', width: '156%', height: '178%' },
    { id: 'v5', left: '-28%', top: '-40%', width: '160%', height: '180%' },
    { id: 'v6', left: '-25%', top: '-46%', width: '155%', height: '185%' },
  ];

  for (const v of variations) {
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,600&display=swap');
        body {
          background: #0d0614;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          color: white;
        }
        .wrapper {
          position: relative;
          display: inline-block;
          font-family: 'Bodoni Moda', serif;
          font-style: italic;
          font-weight: 600;
          font-size: 7.2rem;
          line-height: 0.88;
        }
        .line1 {
          color: #FFFFFF;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }
        .line2 {
          color: #C4A1FF;
          letter-spacing: 0.04em;
          white-space: nowrap;
        }
        .botanical-svg {
          position: absolute;
          left: ${v.left};
          top: ${v.top};
          width: ${v.width};
          height: ${v.height};
          pointer-events: none;
          overflow: visible;
          z-index: 5;
        }
        .period {
          display: inline-block;
          width: 0.24em;
          height: 0.24em;
          border-radius: 50%;
          background: radial-gradient(circle, #FFFFFF 0%, #EADBFF 50%, #A876F5 100%);
          box-shadow: 0 0 12px #FFFFFF, 0 0 24px #B082F8;
          vertical-align: middle;
          margin-left: 0.08em;
          transform: translateY(-0.06em);
        }
      </style>
    </head>
    <body>
      <div class="wrapper" id="title-wrap">
        <svg class="botanical-svg" viewBox="0 0 1024 419" preserveAspectRatio="none">
          <image href="/images/botanical/hero-botanical-master.png" x="0" y="0" width="1024" height="419" />
        </svg>
        <div class="line1" style="position: relative; z-index: 10;">ARYAN</div>
        <div class="line2" style="position: relative; z-index: 10;">KELKAR<span class="period"></span></div>
      </div>
    </body>
    </html>
    `;

    fs.writeFileSync(path.join(__dirname, '..', 'public', 'test_align_tmp.html'), html);
    await page.goto('http://localhost:3000/test_align_tmp.html', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    const shotPath = path.join(__dirname, `align_${v.id}.png`);
    await page.locator('#title-wrap').screenshot({ path: shotPath });
    console.log(`Saved ${v.id}: left=${v.left}, top=${v.top}, width=${v.width}, height=${v.height}`);
  }

  await browser.close();
}

testGrid().catch(console.error);

