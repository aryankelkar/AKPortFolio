const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function auditAndExtractGrowthAssets() {
  const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'master_botanical_transparent.png');
  const { data, info } = await sharp(masterPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  console.log(`Auditing Master Botanical Asset: ${width}x${height}, channels: ${channels}`);

  const growthDir = path.join(__dirname, '..', 'public', 'images', 'botanical', 'growth');

  // Helper to extract a bounding box with trim
  async function extractRegion(left, top, w, h, outFile, maskFn = null) {
    const regionBuf = Buffer.alloc(w * h * channels, 0);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const mx = left + x;
        const my = top + y;
        if (mx >= 0 && mx < width && my >= 0 && my < height) {
          const srcIdx = (my * width + mx) * channels;
          const dstIdx = (y * w + x) * channels;
          const r = data[srcIdx];
          const g = data[srcIdx + 1];
          const b = data[srcIdx + 2];
          const a = data[srcIdx + 3];

          if (maskFn ? maskFn(x, y, r, g, b, a) : a > 10) {
            regionBuf[dstIdx] = r;
            regionBuf[dstIdx + 1] = g;
            regionBuf[dstIdx + 2] = b;
            regionBuf[dstIdx + 3] = a;
          }
        }
      }
    }

    // Find non-zero bounds to trim tightly
    let minX = w, minY = h, maxX = 0, maxY = 0, count = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (regionBuf[(y * w + x) * channels + 3] > 15) {
          count++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (count === 0) {
      console.warn(`Empty extraction for ${outFile}`);
      return null;
    }

    const pad = 2;
    const l = Math.max(0, minX - pad);
    const t = Math.max(0, minY - pad);
    const trimW = Math.min(w - 1, maxX + pad) - l + 1;
    const trimH = Math.min(h - 1, maxY + pad) - t + 1;

    const trimmed = await sharp(regionBuf, { raw: { width: w, height: h, channels } })
      .extract({ left: l, top: t, width: trimW, height: trimH })
      .png()
      .toFile(path.join(growthDir, outFile));

    console.log(`Saved ${outFile}: ${trimW}x${trimH} (origin in master: ${left + l}, ${top + t})`);
    return { file: outFile, width: trimW, height: trimH, masterX: left + l, masterY: top + t };
  }

  // =========================================================================
  // 1. BUDS: Closed buds that precede flower emergence
  // =========================================================================
  // Purple Bud 1 (from master top-right, around x: 575..615, y: 65..110)
  await extractRegion(570, 65, 50, 50, 'buds/bud-purple-top.png');

  // Purple Bud 2 (from master bottom nodding bud, x: 205..245, y: 390..418)
  await extractRegion(195, 385, 55, 45, 'buds/bud-purple-low.png');

  // Red Bud (from master red lily cluster side-bud, x: 215..260, y: 85..145)
  await extractRegion(215, 85, 45, 60, 'buds/bud-red.png');

  // Blue Bud (from master blue lily base, x: 535..585, y: 360..410)
  await extractRegion(535, 360, 50, 50, 'buds/bud-blue.png');

  // Generic closed swelling buds for stage transitions:
  await extractRegion(220, 230, 45, 45, 'buds/bud-swelling-red.png');
  await extractRegion(625, 420, 45, 45, 'buds/bud-swelling-purple.png');

  // =========================================================================
  // 2. LEAVES: Distinct painted botanical leaves with petioles & veins
  // =========================================================================
  // Leaf 1: Upper arching leaf near A/R (x: 275..345, y: 155..215)
  await extractRegion(275, 155, 70, 60, 'leaves/leaf-01-upper.png');

  // Leaf 2: Graceful trailing leaf near top purple lily (x: 380..445, y: 180..235)
  await extractRegion(380, 180, 65, 55, 'leaves/leaf-02-mid.png');

  // Leaf 3: Trailing leaf toward blue lily (x: 580..635, y: 75..120)
  await extractRegion(580, 75, 55, 45, 'leaves/leaf-03-top.png');

  // Leaf 4: Leaf along lower vine under KELKAR (x: 485..560, y: 285..340)
  await extractRegion(485, 285, 75, 55, 'leaves/leaf-04-lower.png');

  // Leaf 5: Leaf near lower purple lily (x: 790..845, y: 245..300)
  await extractRegion(790, 245, 55, 55, 'leaves/leaf-05-right.png');

  // Leaf 6: Leaf under blue lily (x: 875..930, y: 200..250)
  await extractRegion(875, 200, 55, 50, 'leaves/leaf-06-blue.png');

  // =========================================================================
  // 3. FLOWERS: Separated Core vs Petals vs Filaments
  // =========================================================================
  // --- TOP PURPLE LILY (center ~ 475, 115) ---
  // A. Centre: Golden stamens & inner receptacle (x: 440..510, y: 90..150)
  await extractRegion(440, 90, 70, 60, 'flowers/purple/top-centre.png', (x, y, r, g, b, a) => {
    // stamens have gold pollen (r > 150, g > 110, b < 100) or inner throat
    const isStamen = (r > 140 && g > 100 && b < 110);
    const isInnerThroat = (r > 90 && b > 80 && x >= 15 && x <= 55 && y >= 15 && y <= 45);
    return isStamen || isInnerThroat;
  });

  // B. Outer flared petals (petals 1-3)
  await extractRegion(350, 15, 220, 195, 'flowers/purple/top-petals-outer.png', (x, y, r, g, b, a) => {
    // outer flared petal tips (left, top, bottom-left)
    const isStamen = (r > 155 && g > 115 && b < 100);
    const isPurple = (b > 65 && r > 55 && (b > g || r > g));
    return isPurple && !isStamen;
  });

  // --- RED SPIDER LILY (center ~ 160, 160) ---
  // A. Centre perianth core
  await extractRegion(115, 130, 90, 85, 'flowers/red/centre-core.png', (x, y, r, g, b, a) => {
    return (r > 110 && (r > g + 20) && x >= 15 && x <= 75 && y >= 15 && y <= 70);
  });

  // B. Radiating filaments and curled tendrils
  await extractRegion(25, 30, 275, 220, 'flowers/red/petal-filaments.png', (x, y, r, g, b, a) => {
    const isRed = (r > 80 && (r > g + 15 || r > b + 15));
    return isRed;
  });

  // --- BLUE SPIDER LILY (center ~ 910, 150) ---
  // A. Centre core
  await extractRegion(860, 120, 85, 75, 'flowers/blue/centre-core.png', (x, y, r, g, b, a) => {
    return (b > 80 && b > r + 15 && x >= 15 && x <= 70 && y >= 15 && y <= 60);
  });

  // B. Radiating cyan filaments & glowing tips
  await extractRegion(780, 50, 235, 170, 'flowers/blue/petal-filaments.png', (x, y, r, g, b, a) => {
    return (b > 70 && b > r + 10);
  });

  // --- LOWER PURPLE LILY (center ~ 735, 305) ---
  // A. Golden stamen & pistil
  await extractRegion(700, 270, 75, 70, 'flowers/purple/low-centre.png', (x, y, r, g, b, a) => {
    const isStamen = (r > 140 && g > 100 && b < 110);
    const isThroat = (r > 90 && b > 80 && x >= 15 && x <= 60 && y >= 15 && y <= 55);
    return isStamen || isThroat;
  });

  // B. Petals
  await extractRegion(600, 200, 260, 200, 'flowers/purple/low-petals.png', (x, y, r, g, b, a) => {
    const isStamen = (r > 155 && g > 115 && b < 100);
    const isPurple = (b > 65 && r > 55 && (b > g || r > g));
    return isPurple && !isStamen;
  });

  console.log('Finished auditing and generating growth assets!');
}

auditAndExtractGrowthAssets().catch(console.error);

