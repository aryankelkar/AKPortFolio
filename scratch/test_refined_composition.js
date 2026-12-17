const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

async function testRefinedStatic() {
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
        overflow: hidden;
      }
      .title-container {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        font-family: 'Bodoni Moda', serif;
        font-style: italic;
        font-weight: 600;
        font-size: 7.2rem;
        line-height: 0.90;
      }
      .line1 {
        display: block;
        text-align: center;
        color: #FFFFFF;
        letter-spacing: 0.05em;
        white-space: nowrap;
        background: linear-gradient(180deg, #FFFFFF 0%, #FAF5FF 55%, #D5C6F0 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 4px 24px rgba(0,0,0,0.95)) drop-shadow(0 0 16px rgba(255,255,255,0.45)) drop-shadow(0 0 32px rgba(168,85,247,0.30));
        position: relative;
      }
      .line2 {
        display: block;
        text-align: center;
        color: #C4A1FF;
        letter-spacing: 0.04em;
        white-space: nowrap;
        background: linear-gradient(180deg, #F3E8FF 0%, #C084FC 55%, #8B5CF6 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 4px 24px rgba(0,0,0,0.95)) drop-shadow(0 0 24px rgba(192,132,252,0.65)) drop-shadow(0 0 48px rgba(147,83,237,0.40));
        position: relative;
      }
      .period {
        display: inline-block;
        width: 0.22em;
        height: 0.22em;
        border-radius: 50%;
        background: radial-gradient(circle, #FFFFFF 0%, #EADBFF 50%, #A876F5 100%);
        box-shadow: 0 0 12px #FFFFFF, 0 0 24px #B082F8, 0 0 36px rgba(176,130,248,0.8);
        vertical-align: middle;
        margin-left: 0.06em;
        transform: translateY(-0.06em);
        -webkit-text-fill-color: initial;
      }
      .botanical-svg {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 140%;
        height: 160%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        overflow: visible;
      }
    </style>
  </head>
  <body>
    <div class="title-container" id="title-box">
      <!-- Botanical SVG Overlay -->
      <svg class="botanical-svg" viewBox="0 0 1000 420" preserveAspectRatio="none">
        <defs>
          {/* Organic Woody Moss-Olive Vine Gradient */}
          <linearGradient id="stemWoodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1A2215" />
            <stop offset="35%" stop-color="#344328" />
            <stop offset="70%" stop-color="#556943" />
            <stop offset="100%" stop-color="#7B9263" />
          </linearGradient>

          {/* Leaf Forest Olive Gradient */}
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#141E11" />
            <stop offset="50%" stop-color="#2D3E24" />
            <stop offset="100%" stop-color="#678252" />
          </linearGradient>

          {/* Soft Depth Shadow for Stems */}
          <filter id="stemShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2.0" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.85" />
          </filter>

          {/* Ambient Glows */}
          <radialGradient id="auraRedRefined" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#DC2626" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#991B1B" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraPurpleTopRefined" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#A855F7" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#7C3AED" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#4C1D95" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraBlueRefined" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00D2FF" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#2563EB" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraPurpleLowRefined" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#C084FC" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#9333EA" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#581C87" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Ambient Depth Auras behind each flower -->
        <g id="ambient-auras">
          <circle cx="175" cy="145" r="55" fill="url(#auraRedRefined)" />
          <circle cx="485" cy="95" r="55" fill="url(#auraPurpleTopRefined)" />
          <circle cx="800" cy="160" r="50" fill="url(#auraBlueRefined)" />
          <circle cx="705" cy="305" r="55" fill="url(#auraPurpleLowRefined)" />
        </g>

        <!-- REAR STEMS & VINES (z-0) -->
        <g id="rear-stems" filter="url(#stemShadow)">
          <!-- Main Upper Vine: From root near A, arching over R and into Top Purple Lily -->
          <path id="path-main-upper" d="M 120,280 C 130,220 155,160 180,140 C 220,110 320,80 390,95 C 430,105 450,100 485,95" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />

          <!-- Branch to nodding bud dangling to bottom-left -->
          <path d="M 160,180 C 140,220 115,260 90,300" fill="none" stroke="url(#stemWoodGrad)" stroke-width="2.6" stroke-linecap="round" />

          <!-- Vine from Top Purple Lily continuing right toward Blue Spider Lily -->
          <path id="path-to-blue" d="M 485,95 C 550,110 650,90 730,120 C 760,132 785,150 800,160" fill="none" stroke="url(#stemWoodGrad)" stroke-width="2.8" stroke-linecap="round" />

          <!-- Lower Vine: Swooping from left under K E L K A R into Lower Purple Lily -->
          <path id="path-lower-baseline" d="M 140,260 C 180,340 280,380 430,375 C 550,370 630,340 705,305 C 750,290 810,295 845,305" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />
        </g>

        <!-- REAR LEAVES & NODDING BUDS -->
        <g id="rear-foliage">
          <!-- Nodding bud bottom-left -->
          <g transform="translate(90, 300) rotate(45)">
            <ellipse cx="0" cy="0" rx="4.5" ry="9" fill="#9333EA" opacity="0.9" />
            <path d="M -3,5 C -2,12 2,12 3,5 Z" fill="#3A4B2D" />
          </g>
          <!-- Small leaf near A -->
          <path d="M 170,120 C 160,105 145,108 140,118 C 150,125 165,125 170,120 Z" fill="url(#leafGrad)" />
          <!-- Small leaf near R/Y -->
          <path d="M 360,85 C 375,70 395,75 405,85 C 390,92 375,90 360,85 Z" fill="url(#leafGrad)" />
          <!-- Nodding bud top right of purple lily -->
          <g transform="translate(565, 80) rotate(-35)">
            <ellipse cx="0" cy="0" rx="4.5" ry="9" fill="#A855F7" opacity="0.9" />
            <path d="M -3,5 C -2,12 2,12 3,5 Z" fill="#3A4B2D" />
          </g>
          <!-- Leaf on baseline vine under E -->
          <path d="M 290,375 C 275,390 260,385 255,375 C 268,368 282,370 290,375 Z" fill="url(#leafGrad)" />
          <!-- Leaf on baseline vine under A -->
          <path d="M 590,355 C 610,365 625,355 628,342 C 612,345 598,348 590,355 Z" fill="url(#leafGrad)" />
        </g>

        <!-- 4 REFINED, 30% SCALED-DOWN FLOWERS -->
        <!-- 1. Upper-center Purple Lily (485, 95) — Delicate, refined, 145x140 -->
        <g id="flower-top-purple" transform="translate(485, 95)">
          <image href="/images/botanical/flower_top_purple_tight.png" x="-72" y="-70" width="145" height="140" preserveAspectRatio="xMidYMid meet" opacity="0.98" />
        </g>

        <!-- 2. Upper-left Red Spider Lily (175, 145) — Delicate, 175x145, moved inward -->
        <g id="flower-red" transform="translate(175, 145)">
          <image href="/images/botanical/flower_red_tight.png" x="-88" y="-72" width="175" height="145" preserveAspectRatio="xMidYMid meet" opacity="0.98" />
        </g>

        <!-- 3. Upper-right Blue Spider Lily (800, 160) — Delicate, 145x125, moved inward -->
        <g id="flower-blue" transform="translate(800, 160)">
          <image href="/images/botanical/flower_blue_tight.png" x="-72" y="-62" width="145" height="125" preserveAspectRatio="xMidYMid meet" opacity="0.98" />
        </g>

        <!-- 4. Lower-right Purple Lily (705, 305) — Delicate, 160x130, nestled below KELKAR -->
        <g id="flower-lower-purple" transform="translate(705, 305)">
          <image href="/images/botanical/flower_lower_purple_tight.png" x="-80" y="-65" width="160" height="130" preserveAspectRatio="xMidYMid meet" opacity="0.98" />
        </g>
      </svg>

      <!-- LAYER B: Centered Typography (z-10) -->
      <div style="position: relative; z-index: 10;">
        <div class="line1">ARYAN</div>
        <div class="line2">KELKAR<span class="period"></span></div>
      </div>

      <!-- LAYER C: Foreground Intertwining Accents (z-20) -->
      <svg class="botanical-svg" style="z-index: 20;" viewBox="0 0 1000 420" preserveAspectRatio="none">
        <!-- Leaf curling gently across stroke of Y -->
        <path d="M 430,165 C 445,152 460,158 465,170 C 450,175 435,172 430,165 Z" fill="url(#leafGrad)" opacity="0.95" />
        <!-- Leaf tip curling gently near arm of K in KELKAR -->
        <path d="M 215,285 C 228,272 242,278 245,290 C 232,295 220,292 215,285 Z" fill="url(#leafGrad)" opacity="0.95" />
        <!-- Petal tip from lower purple lily gently touching baseline of R in KELKAR -->
        <path d="M 695,290 C 702,280 714,285 718,295 C 708,300 698,298 695,290 Z" fill="#A855F7" opacity="0.9" />

        <!-- 4-pointed Diamond Star Glints -->
        <g transform="translate(270, 110)">
          <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 5px #FFFFFF)" />
          <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
        </g>
        <g transform="translate(565, 300)">
          <polygon points="0,-5 1.5,0 0,5 -1.5,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 4px #D4BEFF)" />
          <circle cx="0" cy="0" r="0.7" fill="#FFFFFF" />
        </g>
        <g transform="translate(820, 310)">
          <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 6px #B082F8)" />
          <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
        </g>
        <g transform="translate(485, 90)">
          <polygon points="0,-4.5 1.3,0 0,4.5 -1.3,0" fill="#FFFBEB" style="filter: drop-shadow(0 0 4px #FDE047)" />
          <circle cx="0" cy="0" r="0.6" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  </body>
  </html>
  `;

  fs.writeFileSync(path.join(__dirname, '..', 'public', 'test_refined_composition.html'), html);
  await page.goto('http://localhost:3000/test_refined_composition.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  const shotPath = path.join(__dirname, 'refined_composition_test.png');
  await page.locator('#title-box').screenshot({ path: shotPath });
  console.log('Saved refined_composition_test.png');

  await browser.close();
}

testRefinedStatic().catch(console.error);

