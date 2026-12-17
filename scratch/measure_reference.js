const sharp = require('sharp');
const path = require('path');

const refPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'reference_hero_target.jpg');

async function measureReference() {
  const { data, info } = await sharp(refPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  console.log(`Reference Image: ${width}x${height}`);

  // Let's sample luminance to find where ARYAN and KELKAR. sit
  // ARYAN is bright ivory-white in top half
  // KELKAR is bright lavender in lower half
  // Let's find row averages of brightness in the middle area (x: 100 to 900)
  const rowBright = [];
  for (let y = 0; y < height; y++) {
    let sum = 0, count = 0;
    for (let x = 150; x < 850; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx], g = data[idx+1], b = data[idx+2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      sum += lum;
      count++;
    }
    rowBright.push({ y, avg: sum / count });
  }

  // Find peak rows for Line 1 (ARYAN) and Line 2 (KELKAR.)
  let peak1 = { y: 0, val: 0 };
  let peak2 = { y: 0, val: 0 };
  for (const r of rowBright) {
    if (r.y > 100 && r.y < 280 && r.avg > peak1.val) {
      peak1 = { y: r.y, val: r.avg };
    }
    if (r.y > 280 && r.y < 450 && r.avg > peak2.val) {
      peak2 = { y: r.y, val: r.avg };
    }
  }

  console.log('Peak Line 1 (ARYAN) center approx y:', peak1.y);
  console.log('Peak Line 2 (KELKAR.) center approx y:', peak2.y);

  // Let's find horizontal extents of ARYAN around peak1.y
  let minX1 = width, maxX1 = 0;
  for (let y = peak1.y - 40; y <= peak1.y + 40; y++) {
    for (let x = 100; x < 900; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx], g = data[idx+1], b = data[idx+2];
      if (r > 180 && g > 180 && b > 180) { // bright white letters
        if (x < minX1) minX1 = x;
        if (x > maxX1) maxX1 = x;
      }
    }
  }
  console.log(`Line 1 (ARYAN) x bounds: [${minX1}, ${maxX1}], width: ${maxX1 - minX1}, center: ${(minX1 + maxX1)/2}`);

  // Let's find horizontal extents of KELKAR. around peak2.y
  let minX2 = width, maxX2 = 0;
  for (let y = peak2.y - 40; y <= peak2.y + 40; y++) {
    for (let x = 100; x < 900; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx], g = data[idx+1], b = data[idx+2];
      if (b > 160 && (r > 120 || g > 120)) { // bright lavender letters
        if (x < minX2) minX2 = x;
        if (x > maxX2) maxX2 = x;
      }
    }
  }
  console.log(`Line 2 (KELKAR.) x bounds: [${minX2}, ${maxX2}], width: ${maxX2 - minX2}, center: ${(minX2 + maxX2)/2}`);
}

measureReference().catch(console.error);

