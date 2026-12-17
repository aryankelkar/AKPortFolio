const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function testPerfectHero() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,600;1,700&display=swap" rel="stylesheet">
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          background-color: #0c0817;
          background-image: 
            radial-gradient(ellipse 80% 60% at 30% 40%, rgba(88, 28, 135, 0.28) 0%, transparent 70%),
            linear-gradient(to bottom, #090514 0%, #120b22 100%);
          color: white;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Cormorant Garamond', Georgia, serif;
          overflow: hidden;
        }

        /* Hero Container */
        .hero-title-container {
          position: relative;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          user-select: none;
          padding: 80px 120px;
        }

        /* Atmospheric Volumetric Violet Glow */
        .atmospheric-aura {
          position: absolute;
          inset: -40px -60px;
          background: radial-gradient(ellipse at center, rgba(168, 85, 247, 0.22) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 75%);
          filter: blur(40px);
          pointer-events: none;
          z-index: 0;
        }

        /* Typography */
        .hero-text {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          font-style: italic;
          font-weight: 700;
          line-height: 0.88;
          text-align: center;
        }

        .line1 {
          font-size: 118px;
          letter-spacing: 0.06em;
          background: linear-gradient(180deg, #FFFFFF 0%, #FAF5FF 45%, #D4C6F4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 2px 14px rgba(255, 255, 255, 0.45)) drop-shadow(0 0 28px rgba(168, 85, 247, 0.35));
          display: inline-block;
          position: relative;
        }

        .line2 {
          font-size: 118px;
          letter-spacing: 0.06em;
          background: linear-gradient(180deg, #FFFFFF 0%, #E9D5FF 28%, #C084FC 68%, #9333EA 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 2px 14px rgba(192, 132, 252, 0.55)) drop-shadow(0 0 35px rgba(147, 51, 234, 0.45));
          display: inline-block;
          position: relative;
          margin-top: -6px;
        }

        .luminous-dot {
          display: inline-block;
          width: 0.22em;
          height: 0.22em;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 35%, #FFFFFF 0%, #E9D5FF 45%, #A855F7 85%, #6B21A8 100%);
          box-shadow: 0 0 14px #E9D5FF, 0 0 28px #A855F7, 0 0 45px #7E22CE;
          margin-left: 0.08em;
          vertical-align: baseline;
          transform: translateY(-0.06em);
        }

        /* Botanical Art Layer */
        .botanical-svg-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }

        /* Flower styling */
        .flower-node {
          transform-origin: center center;
          filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.8));
        }

        /* Diamond Star Glints */
        .star-glint {
          filter: drop-shadow(0 0 6px #FFFFFF) drop-shadow(0 0 12px #D8B4FE);
          animation: glintPulse 3.5s ease-in-out infinite alternate;
        }

        @keyframes glintPulse {
          0%, 100% { opacity: 0.85; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      </style>
    </head>
    <body>
      <div class="hero-title-container" id="heroWrapper">
        <div class="atmospheric-aura"></div>

        <!-- SVG Botanical System (Background Layer z-0) -->
        <svg class="botanical-svg-layer" viewBox="0 0 960 480" style="z-index: 1;">
          <defs>
            <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1B2216" />
              <stop offset="40%" stopColor="#3C482A" />
              <stop offset="80%" stopColor="#5E7245" />
              <stop offset="100%" stopColor="#819662" />
            </linearGradient>

            <filter id="stemShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.9" />
            </filter>

            <!-- Radial Bloom Auras -->
            <radialGradient id="bloomRedAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#B91C1C" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="bloomPurpleTopAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C084FC" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#7E22CE" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#581C87" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="bloomBlueAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#1D4ED8" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="bloomPurpleLowAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D8B4FE" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#9333EA" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#6B21A8" stopOpacity="0" />
            </radialGradient>
          </defs>

          <!-- Ambient Auras behind flowers -->
          <circle cx="165" cy="185" r="70" fill="url(#bloomRedAura)" />
          <circle cx="480" cy="115" r="75" fill="url(#bloomPurpleTopAura)" />
          <circle cx="810" cy="175" r="70" fill="url(#bloomBlueAura)" />
          <circle cx="735" cy="385" r="75" fill="url(#bloomPurpleLowAura)" />

          <!-- Delicate Organic Connecting Stems -->
          <g filter="url(#stemShadow)">
            <!-- Branch 1: Arching from Red Lily to Top Purple Lily -->
            <path d="M 185,215 C 240,165 340,120 450,125" fill="none" stroke="url(#stemGrad)" stroke-width="3" stroke-linecap="round" />
            
            <!-- Branch 2: Dangling branch from Red Lily down to lower-left bud -->
            <path d="M 175,230 C 160,270 145,310 135,340" fill="none" stroke="url(#stemGrad)" stroke-width="2.6" stroke-linecap="round" />

            <!-- Branch 3: Continuing from Top Purple Lily toward Blue Lily -->
            <path d="M 520,135 C 600,125 700,140 770,170" fill="none" stroke="url(#stemGrad)" stroke-width="2.8" stroke-linecap="round" />

            <!-- Branch 4: Gentle vine undulating across bottom into Lower Purple Lily -->
            <path d="M 190,320 C 260,390 380,415 520,405 C 610,395 670,390 710,385" fill="none" stroke="url(#stemGrad)" stroke-width="3.2" stroke-linecap="round" />
          </g>

          <!-- Small accent buds -->
          <!-- Lower left dangling bud -->
          <g transform="translate(135, 340) rotate(35)">
            <ellipse cx="0" cy="0" rx="5" ry="11" fill="#9333EA" opacity="0.95" />
            <path d="M -3,5 C -2,12 2,12 3,5 Z" fill="#4B5E36" />
          </g>
          <!-- Mid-bottom nodding bud -->
          <g transform="translate(580, 420) rotate(-25)">
            <ellipse cx="0" cy="0" rx="5" ry="10" fill="#A855F7" opacity="0.95" />
            <path d="M -3,5 C -2,11 2,11 3,5 Z" fill="#4B5E36" />
          </g>

          <!-- 4 REDUCED PROPORTION (25-30% smaller) FLOWERS -->
          <!-- 1. Upper-center Purple Lily (nestled gracefully above Y & second A) -->
          <g id="flowerTopPurple" class="flower-node" transform="translate(480, 115)">
            <image href="/images/botanical/flower_top_purple_tight.png" x="-72" y="-70" width="145" height="140" />
          </g>

          <!-- 2. Upper-left Red Spider Lily (delicate, situated to the left of A) -->
          <g id="flowerRed" class="flower-node" transform="translate(160, 185)">
            <image href="/images/botanical/flower_red_tight.png" x="-85" y="-70" width="170" height="140" />
          </g>

          <!-- 3. Upper-right Blue Spider Lily (delicate, to the right of N) -->
          <g id="flowerBlue" class="flower-node" transform="translate(810, 175)">
            <image href="/images/botanical/flower_blue_tight.png" x="-70" y="-60" width="140" height="120" />
          </g>

          <!-- 4. Lower-right Purple Lily (nestled below KELKAR. tail, facing up) -->
          <g id="flowerLowerPurple" class="flower-node" transform="translate(735, 385)">
            <image href="/images/botanical/flower_lower_purple_tight.png" x="-78" y="-62" width="155" height="125" />
          </g>
        </svg>

        <!-- Main Typography Layer (z-10) -->
        <div class="hero-text">
          <div class="line1">ARYAN</div>
          <div class="line2">KELKAR<span class="luminous-dot"></span></div>
        </div>

        <!-- Foreground Intertwining Layer (z-20) -->
        <svg class="botanical-svg-layer" viewBox="0 0 960 480" style="z-index: 20;">
          <!-- Leaf crossing in front of A of ARYAN -->
          <path d="M 245,210 C 255,200 270,205 275,218 C 262,222 250,218 245,210 Z" fill="#678252" opacity="0.95" />
          
          <!-- Leaf crossing in front of E of KELKAR -->
          <path d="M 335,370 C 348,358 362,364 365,376 C 352,382 340,378 335,370 Z" fill="#678252" opacity="0.95" />

          <!-- Specular 4-pointed Diamond Star Glints -->
          <!-- Glint 1: Apex of first 'A' -->
          <g class="star-glint" transform="translate(258, 142)">
            <polygon points="0,-7 2,0 0,7 -2,0" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="1" fill="#FFFFFF" />
          </g>
          <!-- Glint 2: Golden stamen tip of Top Purple Lily -->
          <g class="star-glint" transform="translate(485, 110)">
            <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFBEB" />
            <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
          </g>
          <!-- Glint 3: Arm of 'K' in KELKAR -->
          <g class="star-glint" transform="translate(528, 320)">
            <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
          </g>
          <!-- Glint 4: Luminous period '.' -->
          <g class="star-glint" transform="translate(828, 360)">
            <polygon points="0,-8 2.4,0 0,8 -2.4,0" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="1.2" fill="#FFFFFF" />
          </g>

          <!-- Drifting petals -->
          <circle cx="770, 110" r="2.5" fill="#D8B4FE" opacity="0.85" style="filter: drop-shadow(0 0 4px #C084FC);" />
          <circle cx="340, 420" r="2" fill="#C084FC" opacity="0.8" style="filter: drop-shadow(0 0 4px #A855F7);" />
        </svg>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await page.waitForTimeout(1500);
  const outPath = path.join(__dirname, 'test_perfect_hero.png');
  await page.screenshot({ path: outPath });
  console.log('Saved test_perfect_hero.png');
  await browser.close();
}

testPerfectHero();

