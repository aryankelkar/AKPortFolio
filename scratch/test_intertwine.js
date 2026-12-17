const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

async function testIntertwine() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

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
        text-shadow: 0 4px 20px rgba(0,0,0,0.95), 0 0 14px rgba(255,255,255,0.45), 0 0 28px rgba(168,85,247,0.30);
      }
      .line2 {
        color: #C4A1FF;
        letter-spacing: 0.04em;
        white-space: nowrap;
        text-shadow: 0 4px 22px rgba(0,0,0,0.95), 0 0 24px rgba(180,120,255,0.65), 0 0 48px rgba(147,83,237,0.35);
      }
      .botanical-svg {
        position: absolute;
        left: -35.5%;
        top: -37%;
        width: 163%;
        height: 175%;
        pointer-events: none;
        overflow: visible;
      }
      .period {
        display: inline-block;
        width: 0.24em;
        height: 0.24em;
        border-radius: 50%;
        background: radial-gradient(circle, #FFFFFF 0%, #EADBFF 50%, #A876F5 100%);
        box-shadow: 0 0 12px #FFFFFF, 0 0 24px #B082F8, 0 0 36px rgba(176,130,248,0.8);
        vertical-align: middle;
        margin-left: 0.08em;
        transform: translateY(-0.06em);
      }
      .glint {
        position: absolute;
        pointer-events: none;
        z-index: 25;
      }
    </style>
  </head>
  <body>
    <div class="wrapper" id="title-wrap">
      <!-- LAYER A: Background Botanical (z-0) -->
      <svg class="botanical-svg" style="z-index: 0;" viewBox="0 0 1024 419" preserveAspectRatio="none">
        <image href="/images/botanical/hero-botanical-master.png" x="0" y="0" width="1024" height="419" />
      </svg>

      <!-- LAYER B: Main Typography (z-10) -->
      <div style="position: relative; z-index: 10;">
        <div class="line1">ARYAN</div>
        <div class="line2">KELKAR<span class="period"></span></div>
      </div>

      <!-- LAYER C: Foreground Intertwining Accents (z-20) -->
      <svg class="botanical-svg" style="z-index: 20;" viewBox="0 0 1024 419" preserveAspectRatio="none">
        <defs>
          <mask id="foregroundMask">
            <rect x="0" y="0" width="1024" height="419" fill="black" />
            <!-- Leaf over left leg of A -->
            <circle cx="215" cy="188" r="24" fill="white" />
            <!-- Leaf near waist of R -->
            <circle cx="320" cy="168" r="20" fill="white" />
            <!-- Leaf over stem of Y -->
            <circle cx="435" cy="168" r="20" fill="white" />
            <!-- Vine over base of K -->
            <ellipse cx="195" cy="305" rx="22" ry="16" fill="white" />
            <!-- Leaf over leg of A in KELKAR -->
            <circle cx="615" cy="308" r="22" fill="white" />
            <!-- Petal tip of lower lily over R in KELKAR -->
            <ellipse cx="718" cy="295" rx="20" ry="24" fill="white" />
          </mask>
        </defs>
        <image href="/images/botanical/hero-botanical-master.png" x="0" y="0" width="1024" height="419" mask="url(#foregroundMask)" />
        
        <!-- Diamond star glints -->
        <g transform="translate(245, 115)">
          <polygon points="0,-7 2.2,0 0,7 -2.2,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 5px #FFFFFF)" />
          <circle cx="0" cy="0" r="1" fill="#FFFFFF" />
        </g>
        <g transform="translate(565, 305)">
          <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 4px #D4BEFF)" />
          <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
        </g>
        <g transform="translate(850, 310)">
          <polygon points="0,-7 2.2,0 0,7 -2.2,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 6px #B082F8)" />
          <circle cx="0" cy="0" r="1" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  </body>
  </html>
  `;

  fs.writeFileSync(path.join(__dirname, '..', 'public', 'test_intertwine.html'), html);
  await page.goto('http://localhost:3000/test_intertwine.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  const shotPath = path.join(__dirname, 'intertwine_result.png');
  await page.locator('#title-wrap').screenshot({ path: shotPath });
  console.log('Saved intertwine_result.png');

  await browser.close();
}

testIntertwine().catch(console.error);

