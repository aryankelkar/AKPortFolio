const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

async function testShifts() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const shifts = [
    { id: 's1', left: '-34%', top: '-38%', width: '161%', height: '175%' },
    { id: 's2', left: '-35.5%', top: '-37%', width: '163%', height: '175%' },
    { id: 's3', left: '-37%', top: '-36%', width: '165%', height: '175%' },
  ];

  for (const s of shifts) {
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
          left: ${s.left};
          top: ${s.top};
          width: ${s.width};
          height: ${s.height};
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

    fs.writeFileSync(path.join(__dirname, '..', 'public', 'test_shifts_tmp.html'), html);
    await page.goto('http://localhost:3000/test_shifts_tmp.html', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    const shotPath = path.join(__dirname, `shift_${s.id}.png`);
    await page.locator('#title-wrap').screenshot({ path: shotPath });
    console.log(`Saved shift_${s.id}.png`);
  }

  await browser.close();
}

testShifts().catch(console.error);

