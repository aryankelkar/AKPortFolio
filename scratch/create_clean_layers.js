const sharp = require('sharp');
const path = require('path');

const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'master_botanical_transparent.png');

async function createCleanLayers() {
  const { data, info } = await sharp(masterPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  const bufRed = Buffer.alloc(width * height * channels, 0);
  const bufTopPurple = Buffer.alloc(width * height * channels, 0);
  const bufBlue = Buffer.alloc(width * height * channels, 0);
  const bufLowerPurple = Buffer.alloc(width * height * channels, 0);
  const bufVines = Buffer.alloc(width * height * channels, 0);

  const dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      if (a < 5) continue;

      const dRed = dist(x, y, 159, 162);
      const dTopP = dist(x, y, 475, 113);
      const dBlue = dist(x, y, 917, 139);
      const dLowP = dist(x, y, 735, 298);

      // Green stem or leaf: green is the dominant or near-dominant channel
      const isGreen = (g >= r - 8 && g >= b - 8);

      // 1. Red Spider Lily: red dominates over green and blue in top-left region
      const isRedFlower = (dRed < 180 && x < 280 && y < 270 && !isGreen && (r > g + 15 || r > b + 15));

      // 2. Top Purple Lily: purple (b > g + 10, r > g - 5) or golden stamen in top-center
      const isTopPurpleFlower = (dTopP < 165 && y < 235 && !isGreen && ((b > g + 10 && r > g - 10) || (r > 120 && g > 95 && b < 85 && dTopP < 55)));

      // 3. Blue Spider Lily: blue dominates in top-right
      const isBlueFlower = (dBlue < 165 && x > 750 && !isGreen && (b > r + 15 || b > g + 15));

      // 4. Lower Purple Lily: purple or golden stamen in bottom-right
      const isLowerPurpleFlower = (dLowP < 170 && y >= 195 && x > 560 && !isGreen && ((b > g + 10 && r > g - 10) || (r > 120 && g > 95 && b < 85 && dLowP < 60)));

      if (isRedFlower) {
        bufRed[idx] = r; bufRed[idx+1] = g; bufRed[idx+2] = b; bufRed[idx+3] = a;
      } else if (isTopPurpleFlower) {
        bufTopPurple[idx] = r; bufTopPurple[idx+1] = g; bufTopPurple[idx+2] = b; bufTopPurple[idx+3] = a;
      } else if (isBlueFlower) {
        bufBlue[idx] = r; bufBlue[idx+1] = g; bufBlue[idx+2] = b; bufBlue[idx+3] = a;
      } else if (isLowerPurpleFlower) {
        bufLowerPurple[idx] = r; bufLowerPurple[idx+1] = g; bufLowerPurple[idx+2] = b; bufLowerPurple[idx+3] = a;
      } else {
        // Pure foliage, woody vines, calyxes, and closed nodding buds
        bufVines[idx] = r; bufVines[idx+1] = g; bufVines[idx+2] = b; bufVines[idx+3] = a;
      }
    }
  }

  const outDir = path.join(__dirname, '..', 'public', 'images', 'botanical');

  await sharp(bufRed, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_flower_red.png'));
  console.log('Saved perfect layer_flower_red.png');

  await sharp(bufTopPurple, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_flower_top_purple.png'));
  console.log('Saved perfect layer_flower_top_purple.png');

  await sharp(bufBlue, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_flower_blue.png'));
  console.log('Saved perfect layer_flower_blue.png');

  await sharp(bufLowerPurple, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_flower_lower_purple.png'));
  console.log('Saved perfect layer_flower_lower_purple.png');

  await sharp(bufVines, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_vines_foliage.png'));
  console.log('Saved perfect layer_vines_foliage.png');
}

createCleanLayers().catch(console.error);
