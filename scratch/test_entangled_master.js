const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function testEntangledMaster() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const dir = path.join(__dirname, '..', 'public', 'images', 'botanical');
  const masterBuf = fs.readFileSync(path.join(dir, 'master_botanical_transparent.png'));
  const masterB64 = `data:image/png;base64,${masterBuf.toString('base64')}`;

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
      .wrapper {
        position: relative;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        padding: 80px 140px;
      }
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
      }
      .line2 {
        font-size: 118px;
        letter-spacing: 0.06em;
        background: linear-gradient(180deg, #FFFFFF 0%, #E9D5FF 28%, #C084FC 68%, #9333EA 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 2px 14px rgba(192, 132, 252, 0.55)) drop-shadow(0 0 35px rgba(147, 51, 234, 0.45));
        margin-top: -6px;
      }
      .period {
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
      .botanical-svg {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        overflow: visible;
        width: 128%;
        height: 144%;
      }
      .bg-layer {
        z-index: 0;
      }
      .fg-layer {
        z-index: 20;
      }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <!-- 1. Background Botanical Layer (z-0) -->
      <svg class="botanical-svg bg-layer" viewBox="0 0 1024 419" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="auraRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#EF4444" stop-opacity="0.35" />
            <stop offset="65%" stop-color="#B91C1C" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraPurpleTop" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#C084FC" stop-opacity="0.38" />
            <stop offset="65%" stop-color="#7E22CE" stop-opacity="0.10" />
            <stop offset="100%" stop-color="#581C87" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.35" />
            <stop offset="65%" stop-color="#1D4ED8" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraPurpleLow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#D8B4FE" stop-opacity="0.38" />
            <stop offset="65%" stop-color="#9333EA" stop-opacity="0.10" />
            <stop offset="100%" stop-color="#6B21A8" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Ambient Atmospheric Glows -->
        <circle cx="160" cy="180" r="70" fill="url(#auraRed)" />
        <circle cx="475" cy="115" r="75" fill="url(#auraPurpleTop)" />
        <circle cx="910" cy="145" r="70" fill="url(#auraBlue)" />
        <circle cx="730" cy="305" r="75" fill="url(#auraPurpleLow)" />

        <!-- Master Botanical Artwork Behind Text -->
        <image href="${masterB64}" x="0" y="0" width="1024" height="419" opacity="0.99" />
      </svg>

      <!-- 2. Typography Layer (z-10) -->
      <div class="hero-text">
        <div class="line1">ARYAN</div>
        <div class="line2">KELKAR<span class="period"></span></div>
      </div>

      <!-- 3. Foreground Entanglement Layer (z-20) -->
      <svg class="botanical-svg fg-layer" viewBox="0 0 1024 419" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="fgShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.9" />
          </filter>

          <mask id="fgEntanglementMask">
            <rect x="0" y="0" width="1024" height="419" fill="black" />
            <!-- Crossing 1: Vine & leaf branch crossing in front of left leg of first 'A' in ARYAN -->
            <circle cx="215" cy="190" r="28" fill="white" />
            <path d="M 180,170 C 200,165 225,185 240,205" stroke="white" stroke-width="25" stroke-linecap="round" fill="none" />

            <!-- Crossing 2: Tendril & leaf curling across apex/stem of 'R' in ARYAN -->
            <circle cx="310" cy="165" r="26" fill="white" />

            <!-- Crossing 3: Lower petal lobe of Top Purple Lily resting across right arm of 'Y' -->
            <ellipse cx="445" cy="180" rx="26" ry="22" fill="white" />

            <!-- Crossing 4: Branch & leaf trailing in front of diagonal stroke of 'N' in ARYAN -->
            <circle cx="635" cy="145" r="24" fill="white" />

            <!-- Crossing 5: Main lower vine crossing IN FRONT of baseline stem of 'K' in KELKAR -->
            <circle cx="195" cy="305" r="28" fill="white" />
            <path d="M 170,290 C 190,305 210,315 230,320" stroke="white" stroke-width="24" stroke-linecap="round" fill="none" />

            <!-- Crossing 6: Leaf resting on baseline foot of 'L' in KELKAR -->
            <circle cx="375" cy="340" r="30" fill="white" />

            <!-- Crossing 7: Branch & leaf crossing in front of right leg of second 'A' in KELKAR -->
            <circle cx="610" cy="305" r="26" fill="white" />

            <!-- Crossing 8: Petal tip of Lower Purple Lily resting on baseline tail of 'R' in KELKAR -->
            <ellipse cx="715" cy="285" rx="24" ry="28" fill="white" />
          </mask>
        </defs>

        <!-- Only the masked crossing portions rendered IN FRONT of the letters with drop shadow! -->
        <g filter="url(#fgShadow)">
          <image href="${masterB64}" x="0" y="0" width="1024" height="419" mask="url(#fgEntanglementMask)" opacity="0.99" />
        </g>

        <!-- Specular 4-pointed Diamond Star Glints -->
        <g transform="translate(245, 115)">
          <polygon points="0,-7 2.2,0 0,7 -2.2,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 5px #FFFFFF)" />
          <circle cx="0" cy="0" r="1.0" fill="#FFFFFF" />
        </g>
        <g transform="translate(470, 105)">
          <polygon points="0,-5 1.5,0 0,5 -1.5,0" fill="#FFFBEB" style="filter: drop-shadow(0 0 4px #FDE047)" />
          <circle cx="0" cy="0" r="0.7" fill="#FFFFFF" />
        </g>
        <g transform="translate(565, 305)">
          <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 4px #D4BEFF)" />
          <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
        </g>
        <g transform="translate(850, 310)">
          <polygon points="0,-7 2.2,0 0,7 -2.2,0" fill="#FFFFFF" style="filter: drop-shadow(0 0 6px #B082F8)" />
          <circle cx="0" cy="0" r="1.0" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  </body>
  </html>
  `;

  await page.setContent(html);
  await page.waitForTimeout(600);
  const outPath = path.join(__dirname, 'entangled_master_test.png');
  const el = await page.$('.wrapper');
  if (el) {
    await el.screenshot({ path: outPath });
    console.log(`Saved ${outPath}`);
  }

  await browser.close();
}

testEntangledMaster().catch(console.error);

