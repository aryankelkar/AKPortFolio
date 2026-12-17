const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function testGrowthTimeline() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const dir = path.join(__dirname, '..', 'public', 'images', 'botanical');
  const b64 = (rel) => {
    const f = path.join(dir, rel);
    if (!fs.existsSync(f)) return '';
    return `data:image/png;base64,${fs.readFileSync(f).toString('base64')}`;
  };

  const imgMaster = b64('master_botanical_transparent.png');
  const imgVines = b64('layer_vines_foliage.png');
  const imgFlowerTopP = b64('layer_flower_top_purple.png');
  const imgFlowerRed = b64('layer_flower_red.png');
  const imgFlowerBlue = b64('layer_flower_blue.png');
  const imgFlowerLowP = b64('layer_flower_lower_purple.png');

  const imgBudPurpleTop = b64('growth/buds/bud-purple-top.png');
  const imgBudRed = b64('growth/buds/bud-red.png');
  const imgBudBlue = b64('growth/buds/bud-blue.png');
  const imgBudPurpleLow = b64('growth/buds/bud-purple-low.png');

  console.log('Loaded all botanical layers and buds');

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,700&display=swap" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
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
        letter-spacing: 0.05em;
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
        width: 154%;
        height: 172%;
      }
      .bg-layer { z-index: 0; }
      .fg-layer { z-index: 20; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <!-- 1. Background Botanical Layer (z-0) -->
      <svg class="botanical-svg bg-layer" viewBox="0 0 1024 419" preserveAspectRatio="none">
        <defs>
          <filter id="fgShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2.8" stdDeviation="2.8" flood-color="#000000" flood-opacity="0.92" />
          </filter>

          <!-- Ambient Glow Gradients -->
          <radialGradient id="auraRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#EF4444" stop-opacity="0.38" />
            <stop offset="65%" stop-color="#B91C1C" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraPurpleTop" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#C084FC" stop-opacity="0.40" />
            <stop offset="65%" stop-color="#7E22CE" stop-opacity="0.10" />
            <stop offset="100%" stop-color="#581C87" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.38" />
            <stop offset="65%" stop-color="#1D4ED8" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="auraPurpleLow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#D8B4FE" stop-opacity="0.40" />
            <stop offset="65%" stop-color="#9333EA" stop-opacity="0.10" />
            <stop offset="100%" stop-color="#6B21A8" stop-opacity="0" />
          </radialGradient>

          <!-- Soft Blooming Pollen Flares -->
          <radialGradient id="flareGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9" />
            <stop offset="40%" stop-color="#FDE047" stop-opacity="0.6" />
            <stop offset="70%" stop-color="#C084FC" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#7E22CE" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="flareRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9" />
            <stop offset="40%" stop-color="#F87171" stop-opacity="0.6" />
            <stop offset="70%" stop-color="#EF4444" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#991B1B" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="flareBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9" />
            <stop offset="40%" stop-color="#38BDF8" stop-opacity="0.6" />
            <stop offset="70%" stop-color="#1D4ED8" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0" />
          </radialGradient>

          <!-- Progressive Stem Growth Reveal Mask -->
          <mask id="stemRevealMask">
            <rect x="0" y="0" width="1024" height="419" fill="black" />
            
            <!-- Root node to Red Lily -->
            <path id="mask-stem-root" d="M 140,240 C 135,215 145,195 160,185" stroke="white" stroke-width="32" stroke-linecap="round" fill="none" />
            
            <!-- Main Upper Stem across ARYAN to Top Purple Lily -->
            <path id="mask-stem-upper" d="M 160,185 C 190,165 240,160 275,160 C 330,150 380,135 440,120" stroke="white" stroke-width="30" stroke-linecap="round" fill="none" />
            
            <!-- Branch continuing from Top Purple Lily to Blue Spider Lily -->
            <path id="mask-stem-blue" d="M 440,120 C 520,110 610,120 700,135 C 780,150 840,165 880,190" stroke="white" stroke-width="28" stroke-linecap="round" fill="none" />
            
            <!-- Main Lower Stem swooping under KELKAR to Lower Purple Lily -->
            <path id="mask-stem-lower" d="M 140,240 C 130,285 160,300 200,305 C 260,315 340,335 440,340 C 540,345 610,335 680,330" stroke="white" stroke-width="32" stroke-linecap="round" fill="none" />
            
            <!-- Branch to bottom-left nodding bud -->
            <path id="mask-branch-bud-low" d="M 140,260 C 145,310 175,360 215,395" stroke="white" stroke-width="24" stroke-linecap="round" fill="none" />
            
            <!-- Branch to top-right violet bud -->
            <path id="mask-branch-bud-top" d="M 520,110 C 545,95 565,85 585,80" stroke="white" stroke-width="24" stroke-linecap="round" fill="none" />
            
            <!-- Branch to Lower Purple Lily right tendril -->
            <path id="mask-branch-low-right" d="M 680,330 C 740,330 810,310 850,280 C 875,250 880,210 880,190" stroke="white" stroke-width="26" stroke-linecap="round" fill="none" />
          </mask>

          <!-- Foreground Entanglement Mask -->
          <mask id="fgEntanglementMask">
            <rect x="0" y="0" width="1024" height="419" fill="black" />
            <circle cx="215" cy="190" r="28" fill="white" />
            <path d="M 180,170 C 200,165 225,185 240,205" stroke="white" stroke-width="25" stroke-linecap="round" fill="none" />
            <circle cx="210" cy="115" r="22" fill="white" />
            <circle cx="310" cy="165" r="26" fill="white" />
            <ellipse cx="445" cy="180" rx="26" ry="22" fill="white" />
            <circle cx="635" cy="145" r="24" fill="white" />
            <circle cx="195" cy="305" r="28" fill="white" />
            <path d="M 170,290 C 190,305 210,315 230,320" stroke="white" stroke-width="24" stroke-linecap="round" fill="none" />
            <circle cx="375" cy="340" r="30" fill="white" />
            <circle cx="610" cy="305" r="26" fill="white" />
            <ellipse cx="715" cy="285" rx="24" ry="28" fill="white" />
          </mask>
        </defs>

        <!-- Ambient Depth Glows -->
        <g id="ambient-auras" opacity="0">
          <circle cx="160" cy="180" r="70" fill="url(#auraRed)" />
          <circle cx="475" cy="115" r="75" fill="url(#auraPurpleTop)" />
          <circle cx="910" cy="145" r="70" fill="url(#auraBlue)" />
          <circle cx="730" cy="305" r="75" fill="url(#auraPurpleLow)" />
        </g>

        <!-- 1. PROGRESSIVE STEM & FOLIAGE MASK REVEAL (Layer A) -->
        <g id="vines-growth-group">
          <image href="${imgVines}" x="0" y="0" width="1024" height="419" mask="url(#stemRevealMask)" opacity="0.99" />
        </g>

        <!-- 2. BUDS AT STEM CALYX TIPS BEFORE BLOOM -->
        <!-- Red Bud at (159, 162) -->
        <g id="bud-red-node" transform="translate(159, 162)" opacity="0">
          <image href="${imgBudRed}" x="-22" y="-30" width="45" height="60" />
        </g>

        <!-- Top Purple Bud at (475, 113) -->
        <g id="bud-purple-top-node" transform="translate(475, 113)" opacity="0">
          <image href="${imgBudPurpleTop}" x="-14" y="-16" width="28" height="33" />
        </g>

        <!-- Blue Bud at (917, 139) -->
        <g id="bud-blue-node" transform="translate(917, 139)" opacity="0">
          <image href="${imgBudBlue}" x="-15" y="-18" width="31" height="36" />
        </g>

        <!-- Lower Purple Bud at (735, 298) -->
        <g id="bud-purple-low-node" transform="translate(735, 298)" opacity="0">
          <image href="${imgBudPurpleLow}" x="-13" y="-5" width="26" height="12" />
        </g>

        <!-- 3. INDEPENDENT FLOWER BLOOM GROUPS -->
        <!-- Top Purple Lily Bloom Group (Centered at 475, 113) -->
        <g id="bloom-group-top-purple" opacity="0" style="transform-origin: 475px 113px;">
          <image href="${imgFlowerTopP}" x="0" y="0" width="1024" height="419" opacity="0.99" />
          <circle id="flare-top-purple" cx="475" cy="113" r="50" fill="url(#flareGold)" opacity="0" />
        </g>

        <!-- Red Spider Lily Bloom Group (Centered at 159, 162) -->
        <g id="bloom-group-red" opacity="0" style="transform-origin: 159px 162px;">
          <image href="${imgFlowerRed}" x="0" y="0" width="1024" height="419" opacity="0.99" />
          <circle id="flare-red" cx="159" cy="162" r="55" fill="url(#flareRed)" opacity="0" />
        </g>

        <!-- Blue Spider Lily Bloom Group (Centered at 917, 139) -->
        <g id="bloom-group-blue" opacity="0" style="transform-origin: 917px 139px;">
          <image href="${imgFlowerBlue}" x="0" y="0" width="1024" height="419" opacity="0.99" />
          <circle id="flare-blue" cx="917" cy="139" r="50" fill="url(#flareBlue)" opacity="0" />
        </g>

        <!-- Lower Purple Lily Bloom Group (Centered at 735, 298) -->
        <g id="bloom-group-low-purple" opacity="0" style="transform-origin: 735px 298px;">
          <image href="${imgFlowerLowP}" x="0" y="0" width="1024" height="419" opacity="0.99" />
          <circle id="flare-low-purple" cx="735" cy="298" r="50" fill="url(#flareGold)" opacity="0" />
        </g>

        <!-- 4. FINAL RESTING STATE (Seamlessly crossfades to 100% master artwork) -->
        <image id="master-bg-artwork" href="${imgMaster}" x="0" y="0" width="1024" height="419" opacity="0" />
      </svg>

      <!-- 2. Typography Layer (z-10) -->
      <div class="hero-text">
        <div class="line1">ARYAN</div>
        <div class="line2">KELKAR<span class="period"></span></div>
      </div>

      <!-- 3. Foreground Entanglement Layer (z-20) -->
      <svg class="botanical-svg fg-layer" viewBox="0 0 1024 419" preserveAspectRatio="none">
        <g id="fg-masked-artwork" filter="url(#fgShadow)" opacity="0">
          <image href="${imgMaster}" x="0" y="0" width="1024" height="419" mask="url(#fgEntanglementMask)" opacity="0.99" />
        </g>

        <!-- 4-pointed Diamond Star Glints -->
        <g id="specular-glints" opacity="0">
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
        </g>
      </svg>
    </div>

    <script>
      window.masterTL = gsap.timeline({ paused: true });

      const maskPaths = [
        '#mask-stem-root',
        '#mask-stem-upper',
        '#mask-stem-blue',
        '#mask-stem-lower',
        '#mask-branch-bud-low',
        '#mask-branch-bud-top',
        '#mask-branch-low-right'
      ];

      maskPaths.forEach(id => {
        const p = document.querySelector(id);
        if (p) {
          const len = p.getTotalLength();
          p.style.strokeDasharray = len;
          p.style.strokeDashoffset = len;
        }
      });

      // Construct Complete Biological Growth Timeline (8.6s)
      masterTL
        // Stage 1: Initial Awakening (0.0s - 0.7s)
        .addLabel('initialBud', 0.0)
        .to('#ambient-auras', { opacity: 0.8, duration: 1.0, ease: 'power1.inOut' }, 'initialBud')
        
        // Stage 2: Main Woody Stem Growth & Branching (0.7s - 2.8s)
        .addLabel('mainStemGrowth', 0.7)
        .to('#mask-stem-root', { strokeDashoffset: 0, duration: 0.8, ease: 'power1.inOut' }, 'mainStemGrowth')
        .fromTo('#bud-red-node', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, 'mainStemGrowth+=0.5')
        
        .to('#mask-stem-upper', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 'mainStemGrowth+=0.6')
        .fromTo('#bud-purple-top-node', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, 'mainStemGrowth+=1.3')
        
        .to('#mask-stem-lower', { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 'mainStemGrowth+=0.7')
        .to('#mask-branch-bud-low', { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 'mainStemGrowth+=1.1')
        .fromTo('#bud-purple-low-node', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, 'mainStemGrowth+=1.7')

        // Stage 3: Branching toward Blue Lily & Secondary Bud Extension (2.8s - 3.8s)
        .addLabel('branchGrowth', 2.8)
        .to('#mask-stem-blue', { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 'branchGrowth')
        .to('#mask-branch-bud-top', { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 'branchGrowth+=0.3')
        .to('#mask-branch-low-right', { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 'branchGrowth+=0.2')
        .fromTo('#bud-blue-node', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, 'branchGrowth+=0.7')

        // Stage 4: 1. Upper-Center Purple Lily Bloom (3.8s - 4.8s)
        .addLabel('topPurpleBloom', 3.8)
        .to('#bud-purple-top-node', { scale: 1.35, duration: 0.35, ease: 'power1.out' }, 'topPurpleBloom')
        .to('#bud-purple-top-node', { opacity: 0, scale: 1.6, duration: 0.35, ease: 'power1.in' }, 'topPurpleBloom+=0.25')
        .fromTo('#bloom-group-top-purple', 
          { opacity: 0, scale: 0.2, rotation: -12 }, 
          { opacity: 1, scale: 1, rotation: 0, duration: 0.85, ease: 'power2.out' }, 
          'topPurpleBloom+=0.2'
        )
        .fromTo('#flare-top-purple', { opacity: 0, scale: 0.4 }, { opacity: 0.8, scale: 1.2, duration: 0.4, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 'topPurpleBloom+=0.25')

        // Stage 5: 2. Upper-Left Red Spider Lily Bloom (4.8s - 5.8s)
        .addLabel('redSpiderBloom', 4.8)
        .to('#bud-red-node', { scale: 1.35, duration: 0.35, ease: 'power1.out' }, 'redSpiderBloom')
        .to('#bud-red-node', { opacity: 0, scale: 1.6, duration: 0.35, ease: 'power1.in' }, 'redSpiderBloom+=0.25')
        .fromTo('#bloom-group-red', 
          { opacity: 0, scale: 0.2, rotation: 10 }, 
          { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: 'power2.out' }, 
          'redSpiderBloom+=0.2'
        )
        .fromTo('#flare-red', { opacity: 0, scale: 0.4 }, { opacity: 0.8, scale: 1.2, duration: 0.4, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 'redSpiderBloom+=0.25')

        // Stage 6: 3. Upper-Right Blue Spider Lily Bloom (5.8s - 6.8s)
        .addLabel('blueSpiderBloom', 5.8)
        .to('#bud-blue-node', { scale: 1.35, duration: 0.35, ease: 'power1.out' }, 'blueSpiderBloom')
        .to('#bud-blue-node', { opacity: 0, scale: 1.6, duration: 0.35, ease: 'power1.in' }, 'blueSpiderBloom+=0.25')
        .fromTo('#bloom-group-blue', 
          { opacity: 0, scale: 0.2, rotation: -8 }, 
          { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: 'power2.out' }, 
          'blueSpiderBloom+=0.2'
        )
        .fromTo('#flare-blue', { opacity: 0, scale: 0.4 }, { opacity: 0.8, scale: 1.2, duration: 0.4, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 'blueSpiderBloom+=0.25')

        // Stage 7: 4. Lower-Right Purple Lily Bloom & 3D Entanglement (6.8s - 7.8s)
        .addLabel('lowerPurpleBloom', 6.8)
        .to('#bud-purple-low-node', { scale: 1.35, duration: 0.35, ease: 'power1.out' }, 'lowerPurpleBloom')
        .to('#bud-purple-low-node', { opacity: 0, scale: 1.6, duration: 0.35, ease: 'power1.in' }, 'lowerPurpleBloom+=0.25')
        .fromTo('#bloom-group-low-purple', 
          { opacity: 0, scale: 0.2, rotation: -10 }, 
          { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: 'power2.out' }, 
          'lowerPurpleBloom+=0.2'
        )
        .fromTo('#flare-low-purple', { opacity: 0, scale: 0.4 }, { opacity: 0.8, scale: 1.2, duration: 0.4, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 'lowerPurpleBloom+=0.25')
        
        // 3D Foreground Over-weaving Entanglement locks in smoothly across letters
        .fromTo('#fg-masked-artwork', { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.65, ease: 'power2.out' }, 'lowerPurpleBloom+=0.3')

        // Stage 8: Settle to 100% Master Asset Pixel Fidelity & Glints (7.8s - 8.6s)
        .addLabel('finalSettle', 7.8)
        .to('#master-bg-artwork', { opacity: 1, duration: 0.5, ease: 'power1.inOut' }, 'finalSettle')
        .to(['#vines-growth-group', '#bloom-group-top-purple', '#bloom-group-red', '#bloom-group-blue', '#bloom-group-low-purple'], { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, 'finalSettle')
        .to('#specular-glints', { opacity: 1, duration: 0.6, ease: 'power1.inOut' }, 'finalSettle+=0.2');
    </script>
  </body>
  </html>
  `;

  await page.setContent(html);
  await page.waitForTimeout(500);

  const checkpoints = [
    { label: 'chk1_initial_bud', time: 0.5 },
    { label: 'chk2_stem_25pct', time: 1.3 },
    { label: 'chk3_stem_75pct', time: 2.2 },
    { label: 'chk4_branches_leaves', time: 3.2 },
    { label: 'chk5_closed_buds', time: 3.7 },
    { label: 'chk6_first_flower_opening', time: 4.3 },
    { label: 'chk7_red_spider_blooming', time: 5.3 },
    { label: 'chk8_all_blooming', time: 7.5 },
    { label: 'chk9_final_settled', time: 8.6 },
  ];

  for (const c of checkpoints) {
    await page.evaluate((t) => {
      window.masterTL.seek(t);
    }, c.time);
    await page.waitForTimeout(100);

    const outPath = path.join(__dirname, `timeline_${c.label}.png`);
    const el = await page.$('.wrapper');
    if (el) {
      await el.screenshot({ path: outPath });
      console.log(`Saved ${outPath} at t=${c.time}s`);
    }
  }

  await browser.close();
  console.log('Finished testing timeline checkpoints!');
}

testGrowthTimeline().catch(console.error);
