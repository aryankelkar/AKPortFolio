const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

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
      /* Precise relative placement so viewBox 0 0 1024 419 overlays perfectly */
      left: -22%;
      top: -46%;
      width: 148%;
      height: 178%;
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

fs.writeFileSync(path.join(__dirname, 'test_align_master.html'), html);

async function capture() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  // Serve static files or use local file path
  // Since Chrome blocks local file reading of images sometimes, let's load via localhost:3000 by copying test_align_master.html into public
  fs.copyFileSync(
    path.join(__dirname, 'test_align_master.html'),
    path.join(__dirname, '..', 'public', 'test_align_master.html')
  );

  await page.goto('http://localhost:3000/test_align_master.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const shotPath = path.join(__dirname, 'align_test_1.png');
  await page.locator('#title-wrap').screenshot({ path: shotPath });
  console.log('Saved screenshot to:', shotPath);

  await browser.close();
}

capture().catch(console.error);

