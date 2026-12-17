const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

async function test10Stages() {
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
        position: relative;
        overflow: visible;
      }
      .line2 {
        display: block;
        text-align: center;
        color: #C4A1FF;
        letter-spacing: 0.04em;
        white-space: nowrap;
        position: relative;
        overflow: visible;
      }
      .char-l1 {
        display: inline-block;
        opacity: 0;
        transform: translateY(6px);
        background: linear-gradient(180deg, #FFFFFF 0%, #FAF5FF 55%, #D5C6F0 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 4px 24px rgba(0,0,0,0.95)) drop-shadow(0 0 16px rgba(255,255,255,0.45)) drop-shadow(0 0 32px rgba(168,85,247,0.30));
      }
      .char-l2 {
        display: inline-block;
        opacity: 0;
        transform: translateY(6px);
        background: linear-gradient(180deg, #F3E8FF 0%, #C084FC 55%, #8B5CF6 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 4px 24px rgba(0,0,0,0.95)) drop-shadow(0 0 24px rgba(192,132,252,0.65)) drop-shadow(0 0 48px rgba(147,83,237,0.40));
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
        opacity: 0;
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
      .sheen-beam {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 120px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.7), rgba(192,132,252,0.85), transparent);
        mix-blend-mode: screen;
        pointer-events: none;
        opacity: 0;
        transform: skewX(-20deg);
      }
    </style>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  </head>
  <body>
    <div class="title-container" id="title-box">
      <!-- REAR BOTANICAL LAYER (z-0) -->
      <svg class="botanical-svg" style="z-index: 0;" viewBox="0 0 1000 420" preserveAspectRatio="none">
        <defs>
          <linearGradient id="stemWoodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1A2215" />
            <stop offset="35%" stop-color="#344328" />
            <stop offset="70%" stop-color="#556943" />
            <stop offset="100%" stop-color="#7B9263" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#141E11" />
            <stop offset="50%" stop-color="#2D3E24" />
            <stop offset="100%" stop-color="#678252" />
          </linearGradient>
          <filter id="stemShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2.0" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.85" />
          </filter>

          <radialGradient id="auraRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#DC2626" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#991B1B" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraPurpleTop" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#A855F7" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#7C3AED" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#4C1D95" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00D2FF" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#2563EB" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraPurpleLow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#C084FC" stop-opacity="0.38" />
            <stop offset="60%" stop-color="#9333EA" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#581C87" stop-opacity="0" />
          </radialGradient>

          <radialGradient id="flareGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1" />
            <stop offset="35%" stop-color="#FEF08A" stop-opacity="0.85" />
            <stop offset="70%" stop-color="#E9D5FF" stop-opacity="0.3" />
            <stop offset="100%" stop-color="#C084FC" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="flareRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1" />
            <stop offset="35%" stop-color="#FCA5A5" stop-opacity="0.85" />
            <stop offset="70%" stop-color="#EF4444" stop-opacity="0.3" />
            <stop offset="100%" stop-color="#991B1B" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="flareBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1" />
            <stop offset="35%" stop-color="#BAE6FD" stop-opacity="0.85" />
            <stop offset="70%" stop-color="#38BDF8" stop-opacity="0.3" />
            <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Ambient auras -->
        <g id="auras-group" opacity="0">
          <circle cx="175" cy="145" r="55" fill="url(#auraRed)" />
          <circle cx="485" cy="95" r="55" fill="url(#auraPurpleTop)" />
          <circle cx="800" cy="160" r="50" fill="url(#auraBlue)" />
          <circle cx="705" cy="305" r="55" fill="url(#auraPurpleLow)" />
        </g>

        <!-- Stems with Path IDs for GSAP stroke-dashoffset growth -->
        <g id="stems-group" filter="url(#stemShadow)">
          <path id="stem-upper" d="M 120,280 C 130,220 155,160 180,140 C 220,110 320,80 390,95 C 430,105 450,100 485,95" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />
          <path id="stem-red-branch" d="M 160,180 C 140,220 115,260 90,300" fill="none" stroke="url(#stemWoodGrad)" stroke-width="2.6" stroke-linecap="round" />
          <path id="stem-blue" d="M 485,95 C 550,110 650,90 730,120 C 760,132 785,150 800,160" fill="none" stroke="url(#stemWoodGrad)" stroke-width="2.8" stroke-linecap="round" />
          <path id="stem-lower" d="M 140,260 C 180,340 280,380 430,375 C 550,370 630,340 705,305 C 750,290 810,295 845,305" fill="none" stroke="url(#stemWoodGrad)" stroke-width="3.2" stroke-linecap="round" />
        </g>

        <!-- Leaves & Buds -->
        <g id="foliage-group">
          <g class="botanical-bud" transform="translate(90, 300) rotate(45)" opacity="0">
            <ellipse cx="0" cy="0" rx="4.5" ry="9" fill="#9333EA" opacity="0.9" />
            <path d="M -3,5 C -2,12 2,12 3,5 Z" fill="#3A4B2D" />
          </g>
          <g class="botanical-bud" transform="translate(565, 80) rotate(-35)" opacity="0">
            <ellipse cx="0" cy="0" rx="4.5" ry="9" fill="#A855F7" opacity="0.9" />
            <path d="M -3,5 C -2,12 2,12 3,5 Z" fill="#3A4B2D" />
          </g>
          <path class="botanical-leaf" d="M 170,120 C 160,105 145,108 140,118 C 150,125 165,125 170,120 Z" fill="url(#leafGrad)" opacity="0" />
          <path class="botanical-leaf" d="M 360,85 C 375,70 395,75 405,85 C 390,92 375,90 360,85 Z" fill="url(#leafGrad)" opacity="0" />
          <path class="botanical-leaf" d="M 290,375 C 275,390 260,385 255,375 C 268,368 282,370 290,375 Z" fill="url(#leafGrad)" opacity="0" />
          <path class="botanical-leaf" d="M 590,355 C 610,365 625,355 628,342 C 612,345 598,348 590,355 Z" fill="url(#leafGrad)" opacity="0" />
        </g>

        <!-- 4 DELICATE FLOWERS -->
        <!-- 1. Upper-center Purple Lily (485, 95) -->
        <g id="flower-top-purple" transform="translate(485, 95)" opacity="0">
          <image href="/images/botanical/flower_top_purple_tight.png" x="-72" y="-70" width="145" height="140" preserveAspectRatio="xMidYMid meet" opacity="0.98" />
          <circle id="flare-top-purple" cx="0" cy="0" r="45" fill="url(#flareGold)" opacity="0" />
        </g>

        <!-- 2. Upper-left Red Spider Lily (175, 145) -->
        <g id="flower-red" transform="translate(175, 145)" opacity="0">
          <image href="/images/botanical/flower_red_tight.png" x="-88" y="-72" width="175" height="145" preserveAspectRatio="xMidYMid meet" opacity="0.98" />
          <circle id="flare-red" cx="0" cy="0" r="50" fill="url(#flareRed)" opacity="0" />
        </g>

        <!-- 3. Upper-right Blue Spider Lily (800, 160) -->
        <g id="flower-blue" transform="translate(800, 160)" opacity="0">
          <image href="/images/botanical/flower_blue_tight.png" x="-72" y="-62" width="145" height="125" preserveAspectRatio="xMidYMid meet" opacity="0.98" />
          <circle id="flare-blue" cx="0" cy="0" r="45" fill="url(#flareBlue)" opacity="0" />
        </g>

        <!-- 4. Lower-right Purple Lily (705, 305) -->
        <g id="flower-lower-purple" transform="translate(705, 305)" opacity="0">
          <image href="/images/botanical/flower_lower_purple_tight.png" x="-80" y="-65" width="160" height="130" preserveAspectRatio="xMidYMid meet" opacity="0.98" />
          <circle id="flare-lower-purple" cx="0" cy="0" r="45" fill="url(#flareGold)" opacity="0" />
        </g>
      </svg>

      <!-- LAYER B: Centered Typography (z-10) -->
      <div style="position: relative; z-index: 10;">
        <div class="line1" id="line1">
          <span class="char-l1">A</span><span class="char-l1">R</span><span class="char-l1">Y</span><span class="char-l1">A</span><span class="char-l1">N</span>
          <div class="sheen-beam" id="sheen1"></div>
        </div>
        <div class="line2" id="line2">
          <span class="char-l2">K</span><span class="char-l2">E</span><span class="char-l2">L</span><span class="char-l2">K</span><span class="char-l2">A</span><span class="char-l2">R</span><span class="period" id="period-orb"></span>
          <div class="sheen-beam" id="sheen2"></div>
        </div>
      </div>

      <!-- LAYER C: Foreground Intertwining Accents (z-20) -->
      <svg class="botanical-svg" style="z-index: 20;" viewBox="0 0 1000 420" preserveAspectRatio="none">
        <g id="fg-accents" opacity="0">
          <path d="M 430,165 C 445,152 460,158 465,170 C 450,175 435,172 430,165 Z" fill="url(#leafGrad)" opacity="0.95" />
          <path d="M 215,285 C 228,272 242,278 245,290 C 232,295 220,292 215,285 Z" fill="url(#leafGrad)" opacity="0.95" />
          <path d="M 695,290 C 702,280 714,285 718,295 C 708,300 698,298 695,290 Z" fill="#A855F7" opacity="0.9" />
        </g>

        <!-- 4-pointed Diamond Star Glints -->
        <g id="glints-group" opacity="0">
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
        </g>
      </svg>
    </div>

    <script>
      window.runSequence = function() {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        // Setup stem path lengths for strokeDashoffset drawing
        const sUpper = document.getElementById("stem-upper");
        const sBranch = document.getElementById("stem-red-branch");
        const sBlue = document.getElementById("stem-blue");
        const sLower = document.getElementById("stem-lower");

        [sUpper, sBranch, sBlue, sLower].forEach(p => {
          const l = p.getTotalLength();
          p.style.strokeDasharray = l;
          p.style.strokeDashoffset = l;
        });

        // STAGE 1: Typography Reveal (0.0s - 1.2s)
        const l1 = document.querySelectorAll(".char-l1");
        const l2 = document.querySelectorAll(".char-l2");

        tl.to(l1, {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.35,
          ease: "power2.out"
        }, 0.2);

        tl.to(l2, {
          opacity: 1,
          y: 0,
          stagger: 0.07,
          duration: 0.35,
          ease: "power2.out"
        }, "+=0.15");

        tl.to("#period-orb", {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: "power2.out"
        }, "-=0.1");

        // STAGE 2: Subtle Specular Light Reflection (1.4s - 2.2s)
        tl.fromTo("#sheen1", {
          x: -160,
          opacity: 0
        }, {
          x: 650,
          opacity: 0.8,
          duration: 0.75,
          ease: "power1.inOut"
        }, "+=0.2");

        tl.fromTo("#sheen2", {
          x: -160,
          opacity: 0
        }, {
          x: 750,
          opacity: 0.7,
          duration: 0.75,
          ease: "power1.inOut"
        }, "-=0.45");

        // STAGE 3: Stems Begin Growing Along SVG Paths (2.2s - 3.2s)
        tl.to(sUpper, {
          strokeDashoffset: 0,
          duration: 0.85,
          ease: "power2.inOut"
        }, "+=0.1");

        tl.to(sBranch, {
          strokeDashoffset: 0,
          duration: 0.6,
          ease: "power2.inOut"
        }, "-=0.5");

        tl.to(sBlue, {
          strokeDashoffset: 0,
          duration: 0.7,
          ease: "power2.inOut"
        }, "-=0.4");

        tl.to(sLower, {
          strokeDashoffset: 0,
          duration: 0.95,
          ease: "power2.inOut"
        }, "-=0.7");

        tl.to("#auras-group", {
          opacity: 0.85,
          duration: 0.9,
          ease: "power1.inOut"
        }, "-=0.8");

        // STAGE 4 & 5: Leaves & Buds Emerge Progressively (3.0s - 3.5s)
        tl.fromTo(".botanical-leaf", {
          scale: 0,
          opacity: 0,
          rotation: -20
        }, {
          scale: 1,
          opacity: 0.95,
          rotation: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out"
        }, "-=0.7");

        tl.fromTo(".botanical-bud", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1,
          opacity: 0.95,
          duration: 0.4,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.5");

        // STAGE 6: Upper-center Purple Flower Blooms
        tl.fromTo("#flower-top-purple", {
          scale: 0.12,
          opacity: 0,
          rotation: -14,
          filter: "brightness(1.8) blur(2px)"
        }, {
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: "brightness(1) blur(0px)",
          duration: 0.75,
          ease: "power2.out"
        }, "-=0.35");

        tl.fromTo("#flare-top-purple", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1.4,
          opacity: 0.85,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: "power1.out"
        }, "-=0.6");

        // STAGE 7: Red Flower Blooms
        tl.fromTo("#flower-red", {
          scale: 0.12,
          opacity: 0,
          rotation: 12,
          filter: "brightness(1.8) blur(2px)"
        }, {
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: "brightness(1) blur(0px)",
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.45");

        tl.fromTo("#flare-red", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1.4,
          opacity: 0.8,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: "power1.out"
        }, "-=0.65");

        // STAGE 8: Blue Flower Blooms
        tl.fromTo("#flower-blue", {
          scale: 0.12,
          opacity: 0,
          rotation: -10,
          filter: "brightness(1.8) blur(2px)"
        }, {
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: "brightness(1) blur(0px)",
          duration: 0.75,
          ease: "power2.out"
        }, "-=0.45");

        tl.fromTo("#flare-blue", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1.4,
          opacity: 0.8,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: "power1.out"
        }, "-=0.6");

        // STAGE 9: Lower Purple Flower Blooms & Foreground Entanglement
        tl.fromTo("#flower-lower-purple", {
          scale: 0.12,
          opacity: 0,
          rotation: -12,
          filter: "brightness(1.8) blur(2px)"
        }, {
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: "brightness(1) blur(0px)",
          duration: 0.75,
          ease: "power2.out"
        }, "-=0.45");

        tl.fromTo("#flare-lower-purple", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1.4,
          opacity: 0.8,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: "power1.out"
        }, "-=0.6");

        tl.to("#fg-accents", {
          opacity: 1,
          duration: 0.5,
          ease: "power1.inOut"
        }, "-=0.4");

        // STAGE 10: Entire Composition Settles with Diamond Star Glints
        tl.to("#glints-group", {
          opacity: 1,
          duration: 0.6,
          ease: "power1.inOut"
        }, "-=0.2");

        return tl;
      };
    </script>
  </body>
  </html>
  `;

  fs.writeFileSync(path.join(__dirname, '..', 'public', 'test_10_stages.html'), html);
  console.log('test_10_stages.html written');

  await page.goto('http://localhost:3000/test_10_stages.html', { waitUntil: 'networkidle' });

  // Run sequence and capture frames
  await page.evaluate(() => window.runSequence());

  // Capture Stage 1: Typography reveal (0.7s)
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(__dirname, 'stage1_typography.png') });
  console.log('Captured stage1_typography.png');

  // Capture Stage 2: Specular Sheen (1.8s)
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(__dirname, 'stage2_sheen.png') });
  console.log('Captured stage2_sheen.png');

  // Capture Stage 3: Stem Growth (2.7s)
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(__dirname, 'stage3_stems.png') });
  console.log('Captured stage3_stems.png');

  // Capture Stage 6: Upper purple flower blooms (3.8s)
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(__dirname, 'stage6_first_bloom.png') });
  console.log('Captured stage6_first_bloom.png');

  // Capture Stage 9: All flowers blooming (4.9s)
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(__dirname, 'stage9_all_blooms.png') });
  console.log('Captured stage9_all_blooms.png');

  // Capture Stage 10: Final resting composition (6.0s)
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(__dirname, 'stage10_final_resting.png') });
  console.log('Captured stage10_final_resting.png');

  await browser.close();
}

test10Stages().catch(console.error);

