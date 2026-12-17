const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function testEntanglement() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const dir = path.join(__dirname, '..', 'public', 'images', 'botanical');
  const b64 = (filename) => {
    const buf = fs.readFileSync(path.join(dir, filename));
    return `data:image/png;base64,${buf.toString('base64')}`;
  };

  const imgRed = b64('flower_red_tight.png');
  const imgTopP = b64('flower_top_purple_tight.png');
  const imgBlue = b64('flower_blue_tight.png');
  const imgLowP = b64('flower_lower_purple_tight.png');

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

        .hero-title-container {
          position: relative;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          user-select: none;
          padding: 80px 140px;
        }

        .atmospheric-aura {
          position: absolute;
          inset: -40px -60px;
          background: radial-gradient(ellipse at center, rgba(168, 85, 247, 0.22) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 75%);
          filter: blur(40px);
          pointer-events: none;
          z-index: 0;
        }

        /* Typography (Layer Z-10) */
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

        /* SVG Botanical Layers */
        .botanical-svg-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }

        .flower-node {
          transform-origin: center center;
          filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.8));
        }

        .star-glint {
          filter: drop-shadow(0 0 6px #FFFFFF) drop-shadow(0 0 12px #D8B4FE);
        }
      </style>
    </head>
    <body>
      <div class="hero-title-container" id="heroWrapper">
        <div class="atmospheric-aura"></div>

        <!-- =============================================================
             LAYER 1: BACKGROUND BOTANICALS (z-index: 1, Behind Text)
             ============================================================= -->
        <svg class="botanical-svg-layer" viewBox="0 0 960 480" style="z-index: 1;">
          <defs>
            <!-- Woody Moss-Olive Stem Gradient with realistic highlights -->
            <linearGradient id="stemWoodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1B2216" />
              <stop offset="30%" stopColor="#384628" />
              <stop offset="65%" stopColor="#556940" />
              <stop offset="85%" stopColor="#788F5C" />
              <stop offset="100%" stopColor="#3A482A" />
            </linearGradient>

            <!-- Leaf Forest Olive Gradient -->
            <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#182313" />
              <stop offset="50%" stopColor="#364929" />
              <stop offset="100%" stopColor="#6E8857" />
            </linearGradient>

            <filter id="stemShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.85" />
            </filter>

            <radialGradient id="auraRed" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#B91C1C" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="auraPurpleTop" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C084FC" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#7E22CE" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#581C87" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="auraBlue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#1D4ED8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="auraPurpleLow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D8B4FE" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#9333EA" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#6B21A8" stopOpacity="0" />
            </radialGradient>
          </defs>

          <!-- Ambient Auras behind flowers -->
          <circle cx="160" cy="180" r="65" fill="url(#auraRed)" />
          <circle cx="485" cy="105" r="65" fill="url(#auraPurpleTop)" />
          <circle cx="800" cy="170" r="60" fill="url(#auraBlue)" />
          <circle cx="740" cy="370" r="70" fill="url(#auraPurpleLow)" />

          <!-- ================= BACKGROUND STEM SEGMENTS (PASSING BEHIND LETTERS) ================= -->
          <g filter="url(#stemShadow)">
            <!-- Stem A: From red lily calyx (160, 180), weaving BEHIND the right stroke of first 'A' -->
            <path d="M 160,180 C 200,165 240,150 280,145" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.5" stroke-linecap="round" />

            <!-- Stem B: Weaving BEHIND vertical stem of 'Y' into Top Purple Lily calyx (485, 105) -->
            <path d="M 360,135 C 410,120 450,110 485,105" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />

            <!-- Stem C: From Top Purple Lily (485, 105), weaving BEHIND second 'A' towards 'N' -->
            <path d="M 485,105 C 540,110 600,120 645,135" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.0" stroke-linecap="round" />

            <!-- Stem D: Connecting from 'N' into Blue Lily calyx (800, 170) -->
            <path d="M 720,150 C 750,155 780,165 800,170" fill="none" stroke="url(#stemWoodGrad)" stroke-width="2.8" stroke-linecap="round" />

            <!-- Lower Stem E: Branching from Red Lily downward toward KELKAR -->
            <path d="M 155,200 C 145,230 135,260 130,290" fill="none" stroke="url(#stemWoodGrad)" stroke-width="2.8" stroke-linecap="round" />

            <!-- Lower Stem F: Weaving BEHIND 'E' in KELKAR -->
            <path d="M 215,285 C 255,305 285,315 320,320" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />

            <!-- Lower Stem G: Weaving BEHIND second 'K' in KELKAR -->
            <path d="M 410,325 C 460,325 500,320 540,315" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.0" stroke-linecap="round" />

            <!-- Lower Stem H: Heading into Lower Purple Lily calyx (740, 370) -->
            <path d="M 640,315 C 680,330 710,350 740,370" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />
          </g>

          <!-- Rear Foliage (Leaves & closed buds behind text) -->
          <!-- Dangling purple bud at bottom left -->
          <g transform="translate(130, 290) rotate(25)">
            <ellipse cx="0" cy="0" rx="4.5" ry="10" fill="#9333EA" opacity="0.95" />
            <path d="M -3,5 C -2,12 2,12 3,5 Z" fill="#3A482A" />
          </g>
          <!-- Nodding bud mid-bottom -->
          <g transform="translate(480, 370) rotate(-20)">
            <ellipse cx="0" cy="0" rx="4.5" ry="9" fill="#A855F7" opacity="0.95" />
            <path d="M -3,5 C -2,11 2,11 3,5 Z" fill="#3A482A" />
          </g>
          <path d="M 220,135 C 210,120 195,123 190,133 C 200,140 215,140 220,135 Z" fill="url(#leafGrad)" opacity="0.95" />
          <path d="M 590,95 C 605,82 622,86 630,96 C 616,102 602,100 590,95 Z" fill="url(#leafGrad)" opacity="0.95" />
          <path d="M 330,345 C 315,360 300,355 295,345 C 308,338 322,340 330,345 Z" fill="url(#leafGrad)" opacity="0.95" />

          <!-- 4 REFINED FLOWERS (Scaled down 25-30% to not overpower letters) -->
          <!-- 1. Upper-center Purple Lily (485, 105) -->
          <g id="flowerTopPurple" class="flower-node" transform="translate(485, 105)">
            <image href="${imgTopP}" x="-70" y="-68" width="140" height="135" />
          </g>

          <!-- 2. Upper-left Red Spider Lily (160, 180) -->
          <g id="flowerRed" class="flower-node" transform="translate(160, 180)">
            <image href="${imgRed}" x="-80" y="-65" width="160" height="135" />
          </g>

          <!-- 3. Upper-right Blue Spider Lily (800, 170) -->
          <g id="flowerBlue" class="flower-node" transform="translate(800, 170)">
            <image href="${imgBlue}" x="-68" y="-58" width="135" height="115" />
          </g>

          <!-- 4. Lower-right Purple Lily (740, 370) -->
          <g id="flowerLowerPurple" class="flower-node" transform="translate(740, 370)">
            <image href="${imgLowP}" x="-75" y="-62" width="150" height="125" />
          </g>
        </svg>

        <!-- =============================================================
             LAYER 2: TYPOGRAPHY (z-index: 10)
             ============================================================= -->
        <div class="hero-text">
          <div class="line1">ARYAN</div>
          <div class="line2">KELKAR<span class="luminous-dot"></span></div>
        </div>

        <!-- =============================================================
             LAYER 3: FOREGROUND ENTANGLEMENT OVERLAYS (z-index: 20)
             THESE STEM SEGMENTS AND LEAVES PASS IN FRONT OF THE LETTERS!
             ============================================================= -->
        <svg class="botanical-svg-layer" viewBox="0 0 960 480" style="z-index: 20;">
          <defs>
            <filter id="fgShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.9" />
            </filter>
          </defs>

          <!-- STEMS PASSING DIRECTLY IN FRONT OF LETTERS -->
          <g filter="url(#fgShadow)">
            <!-- 1. Stem segment crossing IN FRONT OF left leg of first 'A' in ARYAN -->
            <path d="M 205,175 C 220,165 240,155 255,150" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.5" stroke-linecap="round" />

            <!-- 2. Stem segment crossing IN FRONT OF curved bowl of 'R' in ARYAN -->
            <path d="M 280,145 C 310,140 335,138 360,135" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />

            <!-- 3. Stem segment crossing IN FRONT OF diagonal stroke of 'N' in ARYAN -->
            <path d="M 645,135 C 675,142 695,146 720,150" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.0" stroke-linecap="round" />

            <!-- 4. Stem segment crossing IN FRONT OF slanted leg of 'K' in KELKAR -->
            <path d="M 145,260 C 165,275 190,282 215,285" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />

            <!-- 5. Stem segment crossing IN FRONT OF base of 'L' in KELKAR -->
            <path d="M 320,320 C 350,325 380,326 410,325" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />

            <!-- 6. Stem segment crossing IN FRONT OF crossbar of second 'A' in KELKAR -->
            <path d="M 540,315 C 570,310 610,312 640,315" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.0" stroke-linecap="round" />
          </g>

          <!-- Red Spider Lily tentacles curling IN FRONT of 'A' -->
          <path d="M 195,155 C 215,140 225,120 220,105" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round" filter="url(#fgShadow)" />
          <circle cx="220" cy="105" r="2.5" fill="#EF4444" filter="url(#fgShadow)" />

          <!-- Leaves curling in front of letter strokes -->
          <!-- Leaf tip resting on arm of 'K' in KELKAR -->
          <path d="M 210,270 C 225,258 238,264 242,275 C 228,280 216,277 210,270 Z" fill="url(#leafGrad)" opacity="0.95" filter="url(#fgShadow)" />
          <!-- Leaf tip resting on foot of 'L' -->
          <path d="M 375,310 C 390,298 405,304 408,316 C 395,321 382,318 375,310 Z" fill="url(#leafGrad)" opacity="0.95" filter="url(#fgShadow)" />
          <!-- Petal tip from lower purple lily resting on tail of 'R' in KELKAR -->
          <path d="M 725,325 C 735,315 748,320 752,330 C 740,336 728,333 725,325 Z" fill="#A855F7" opacity="0.92" filter="url(#fgShadow)" />

          <!-- Diamond Star Glints -->
          <g class="star-glint" transform="translate(258, 142)">
            <polygon points="0,-7 2,0 0,7 -2,0" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="1" fill="#FFFFFF" />
          </g>
          <g class="star-glint" transform="translate(485, 100)">
            <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFBEB" />
            <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
          </g>
          <g class="star-glint" transform="translate(528, 305)">
            <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
          </g>
          <g class="star-glint" transform="translate(830, 345)">
            <polygon points="0,-8 2.4,0 0,8 -2.4,0" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="1.2" fill="#FFFFFF" />
          </g>
        </svg>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await page.waitForTimeout(2000);
  const outPath = path.join(__dirname, 'test_entanglement_result.png');
  await page.screenshot({ path: outPath });
  console.log('Saved test_entanglement_result.png');
  await browser.close();
}

testEntanglement();
