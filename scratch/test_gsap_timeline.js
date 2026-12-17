const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

async function testGsapSequence() {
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
      .char {
        display: inline-block;
        opacity: 0;
        transform: translateY(6px);
        filter: blur(4px);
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
        width: 154%;
        height: 172%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        overflow: visible;
      }
      .sheen-beam {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 120px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.7), rgba(192,132,252,0.9), transparent);
        mix-blend-mode: screen;
        pointer-events: none;
        opacity: 0;
        transform: translateX(-150px) skewX(-20deg);
      }
    </style>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  </head>
  <body>
    <div class="title-container" id="title-box">
      <!-- LAYER A: Background Botanical (z-0) -->
      <svg class="botanical-svg" style="z-index: 0;" viewBox="0 0 1024 419" preserveAspectRatio="none">
        <defs>
          {/* Radial Auras */}
          <radialGradient id="topPAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#7C3AED" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="redAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#991B1B" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="blueAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#2563EB" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lowPAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#9333EA" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#581C87" stopOpacity="0" />
          </radialGradient>

          {/* Radial Bloom Flare Gradients */}
          <radialGradient id="flareGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#FEF08A" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#E9D5FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="flareRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#FCA5A5" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#EF4444" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#991B1B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="flareBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#BAE6FD" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
          </radialGradient>

          {/* Stem Clip Paths for Growth Animation */}
          <clipPath id="stemGrowthClip">
            <path id="stemDrawMask" d="M 50,350 C 70,300 120,220 175,190 C 230,160 300,225 360,180 C 400,150 430,140 475,113 C 550,150 610,240 680,280 C 735,298 820,270 917,139" fill="none" stroke="white" stroke-width="140" stroke-linecap="round" stroke-linejoin="round" />
            <path id="stemDrawMaskLower" d="M 175,190 C 210,320 300,390 450,380 C 560,370 650,320 735,298 C 800,280 860,290 890,300" fill="none" stroke="white" stroke-width="120" stroke-linecap="round" stroke-linejoin="round" />
          </clipPath>
        </defs>

        {/* Ambient flower glow auras */}
        <g id="auras-group" opacity="0">
          <circle cx="475" cy="113" r="85" fill="url(#topPAura)" />
          <circle cx="159" cy="162" r="75" fill="url(#redAura)" />
          <circle cx="917" cy="139" r="75" fill="url(#blueAura)" />
          <circle cx="735" cy="298" r="80" fill="url(#lowPAura)" />
        </g>

        {/* Woody vines, foliage, and buds with progressive growth clip */}
        <g id="vines-group" opacity="0" clip-path="url(#stemGrowthClip)">
          <image href="/images/botanical/layer_vines_foliage.png" x="0" y="0" width="1024" height="419" />
        </g>

        {/* 1. Upper-center Purple Flower */}
        <g id="flower-top-purple" transform-origin="475 113" opacity="0">
          <image href="/images/botanical/layer_flower_top_purple.png" x="0" y="0" width="1024" height="419" />
          <circle id="flare-top-purple" cx="475" cy="113" r="50" fill="url(#flareGold)" opacity="0" />
        </g>

        {/* 2. Upper-left Red Spider Lily */}
        <g id="flower-red" transform-origin="159 162" opacity="0">
          <image href="/images/botanical/layer_flower_red.png" x="0" y="0" width="1024" height="419" />
          <circle id="flare-red" cx="159" cy="162" r="55" fill="url(#flareRed)" opacity="0" />
        </g>

        {/* 3. Upper-right Blue Spider Lily */}
        <g id="flower-blue" transform-origin="917 139" opacity="0">
          <image href="/images/botanical/layer_flower_blue.png" x="0" y="0" width="1024" height="419" />
          <circle id="flare-blue" cx="917" cy="139" r="55" fill="url(#flareBlue)" opacity="0" />
        </g>

        {/* 4. Lower-right Purple Flower */}
        <g id="flower-lower-purple" transform-origin="735 298" opacity="0">
          <image href="/images/botanical/layer_flower_lower_purple.png" x="0" y="0" width="1024" height="419" />
          <circle id="flare-lower-purple" cx="735" cy="298" r="50" fill="url(#flareGold)" opacity="0" />
        </g>
      </svg>

      <!-- LAYER B: Centered Typography (z-10) -->
      <div style="position: relative; z-index: 10;">
        <div class="line1" id="line1">
          <span class="char">A</span><span class="char">R</span><span class="char">Y</span><span class="char">A</span><span class="char">N</span>
          <div class="sheen-beam" id="sheen1"></div>
        </div>
        <div class="line2" id="line2">
          <span class="char">K</span><span class="char">E</span><span class="char">L</span><span class="char">K</span><span class="char">A</span><span class="char">R</span><span class="period" id="period-orb"></span>
          <div class="sheen-beam" id="sheen2"></div>
        </div>
      </div>

      <!-- LAYER C: Foreground Intertwining Accents (z-20) -->
      <svg class="botanical-svg" style="z-index: 20;" viewBox="0 0 1024 419" preserveAspectRatio="none">
        <defs>
          <mask id="fgMaskAccents">
            <rect x="0" y="0" width="1024" height="419" fill="black" />
            <circle cx="215" cy="188" r="25" fill="white" />
            <circle cx="320" cy="168" r="22" fill="white" />
            <circle cx="435" cy="168" r="22" fill="white" />
            <ellipse cx="195" cy="305" rx="24" ry="18" fill="white" />
            <circle cx="615" cy="308" r="24" fill="white" />
            <ellipse cx="718" cy="295" rx="22" ry="26" fill="white" />
          </mask>
        </defs>
        <g id="fg-accents" opacity="0">
          <image href="/images/botanical/master_botanical_transparent.png" x="0" y="0" width="1024" height="419" mask="url(#fgMaskAccents)" />
        </g>

        <!-- 4-pointed Diamond Star Glints -->
        <g id="glints-group" opacity="0">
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
          <g transform="translate(470, 105)">
            <polygon points="0,-5 1.5,0 0,5 -1.5,0" fill="#FFFBEB" style="filter: drop-shadow(0 0 4px #FDE047)" />
            <circle cx="0" cy="0" r="0.7" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>

    <script>
      window.runSequence = function() {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        // Setup path lengths for stem mask drawing
        const mask1 = document.getElementById("stemDrawMask");
        const mask2 = document.getElementById("stemDrawMaskLower");
        const len1 = mask1.getTotalLength();
        const len2 = mask2.getTotalLength();
        mask1.style.strokeDasharray = len1;
        mask1.style.strokeDashoffset = len1;
        mask2.style.strokeDasharray = len2;
        mask2.style.strokeDashoffset = len2;

        // STAGE 1: Typography Reveal (0.0s - 0.9s)
        const l1Chars = document.querySelectorAll("#line1 .char");
        const l2Chars = document.querySelectorAll("#line2 .char");

        tl.to(l1Chars, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.08,
          duration: 0.35,
          ease: "power2.out"
        }, 0.2);

        tl.to(l2Chars, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.07,
          duration: 0.35,
          ease: "power2.out"
        }, "+=0.15");

        tl.to("#period-orb", {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          ease: "back.out(1.7)"
        }, "-=0.1");

        // STAGE 2: Specular Sheen across Letters (1.2s - 2.0s)
        tl.fromTo("#sheen1", {
          x: -150,
          opacity: 0
        }, {
          x: 650,
          opacity: 0.85,
          duration: 0.75,
          ease: "power1.inOut"
        }, "+=0.2");

        tl.fromTo("#sheen2", {
          x: -150,
          opacity: 0
        }, {
          x: 750,
          opacity: 0.75,
          duration: 0.75,
          ease: "power1.inOut"
        }, "-=0.45");

        // STAGE 3: Stem Growth (2.0s - 3.2s)
        tl.to("#vines-group", {
          opacity: 1,
          duration: 0.2
        }, "+=0.1");

        tl.to(mask1, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.inOut"
        }, "-=0.2");

        tl.to(mask2, {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: "power2.inOut"
        }, "-=0.9");

        tl.to("#auras-group", {
          opacity: 0.85,
          duration: 1.0,
          ease: "power1.inOut"
        }, "-=0.8");

        // STAGE 6: Natural Flower Bloom Sequence (Staggered Bloom)
        // 1. Upper-center Purple Lily
        tl.fromTo("#flower-top-purple", {
          scale: 0.08,
          rotation: -18,
          opacity: 0,
          filter: "brightness(2) blur(3px)"
        }, {
          scale: 1.0,
          rotation: 0,
          opacity: 1,
          filter: "brightness(1) blur(0px)",
          duration: 0.85,
          ease: "back.out(1.4)"
        }, "-=0.4");

        tl.fromTo("#flare-top-purple", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1.6,
          opacity: 0.9,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: "power1.out"
        }, "-=0.7");

        // 2. Upper-left Red Spider Lily
        tl.fromTo("#flower-red", {
          scale: 0.08,
          rotation: 15,
          opacity: 0,
          filter: "brightness(2.2) blur(3px)"
        }, {
          scale: 1.0,
          rotation: 0,
          opacity: 1,
          filter: "brightness(1) blur(0px)",
          duration: 0.9,
          ease: "back.out(1.3)"
        }, "-=0.55");

        tl.fromTo("#flare-red", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1.5,
          opacity: 0.85,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: "power1.out"
        }, "-=0.75");

        // 3. Upper-right Blue Spider Lily
        tl.fromTo("#flower-blue", {
          scale: 0.08,
          rotation: -12,
          opacity: 0,
          filter: "brightness(2.2) blur(3px)"
        }, {
          scale: 1.0,
          rotation: 0,
          opacity: 1,
          filter: "brightness(1) blur(0px)",
          duration: 0.85,
          ease: "back.out(1.3)"
        }, "-=0.6");

        tl.fromTo("#flare-blue", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1.5,
          opacity: 0.85,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: "power1.out"
        }, "-=0.7");

        // 4. Lower-right Purple Lily
        tl.fromTo("#flower-lower-purple", {
          scale: 0.08,
          rotation: -14,
          opacity: 0,
          filter: "brightness(2) blur(3px)"
        }, {
          scale: 1.0,
          rotation: 0,
          opacity: 1,
          filter: "brightness(1) blur(0px)",
          duration: 0.85,
          ease: "back.out(1.4)"
        }, "-=0.55");

        tl.fromTo("#flare-lower-purple", {
          scale: 0.1,
          opacity: 0
        }, {
          scale: 1.5,
          opacity: 0.85,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: "power1.out"
        }, "-=0.7");

        // Foreground Intertwining Accents unfurl
        tl.to("#fg-accents", {
          opacity: 1,
          duration: 0.5,
          ease: "power1.inOut"
        }, "-=0.5");

        // STAGE 7: Settled Glints and Living Breathing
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

  fs.writeFileSync(path.join(__dirname, '..', 'public', 'test_gsap_timeline.html'), html);
  console.log('test_gsap_timeline.html written');

  await page.goto('http://localhost:3000/test_gsap_timeline.html', { waitUntil: 'networkidle' });

  // Run sequence and capture stages
  await page.evaluate(() => window.runSequence());

  // Capture Stage 1: Typography reveal (0.5s)
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(__dirname, 'gsap_stage1_typewriter.png') });
  console.log('Captured gsap_stage1_typewriter.png');

  // Capture Stage 2: Specular Sheen (1.5s)
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(__dirname, 'gsap_stage2_sheen.png') });
  console.log('Captured gsap_stage2_sheen.png');

  // Capture Stage 3: Stem Growth (2.4s)
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(__dirname, 'gsap_stage3_stems.png') });
  console.log('Captured gsap_stage3_stems.png');

  // Capture Stage 6: Bloom (3.3s)
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(__dirname, 'gsap_stage6_bloom.png') });
  console.log('Captured gsap_stage6_bloom.png');

  // Capture Stage 7: Final Living Settled Hero (5.0s)
  await page.waitForTimeout(1700);
  await page.screenshot({ path: path.join(__dirname, 'gsap_stage7_settled.png') });
  console.log('Captured gsap_stage7_settled.png');

  await browser.close();
}

testGsapSequence().catch(console.error);

