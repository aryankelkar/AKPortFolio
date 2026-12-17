const sharp = require('sharp');
const path = require('path');

const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'hero-botanical-master.png');

async function createLayers() {
  const { data, info } = await sharp(masterPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // We want to create 5 buffers of size width*height*4:
  // 1. flowerRed: Red Spider Lily around center (159, 162)
  // 2. flowerTopPurple: Top Purple Lily around center (475, 113)
  // 3. flowerBlue: Blue Spider Lily around center (917, 139)
  // 4. flowerLowerPurple: Lower Purple Lily around center (735, 298)
  // 5. vines: The connecting stems, leaves, and buds

  const bufRed = Buffer.alloc(width * height * channels, 0);
  const bufTopPurple = Buffer.alloc(width * height * channels, 0);
  const bufBlue = Buffer.alloc(width * height * channels, 0);
  const bufLowerPurple = Buffer.alloc(width * height * channels, 0);
  const bufVines = Buffer.alloc(width * height * channels, 0);

  // Helper distance function
  const dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      if (a === 0) continue;

      const dRed = dist(x, y, 159, 162);
      const dTopP = dist(x, y, 475, 113);
      const dBlue = dist(x, y, 917, 139);
      const dLowP = dist(x, y, 735, 298);

      // Check if pixel belongs to Red Spider Lily
      // Red flower petals & filaments are within dRed < 135 and have r > 100 with r > g + 15
      const isRedLily = (dRed < 140 && r > 90 && (r > g + 25 || r > b + 25));

      // Check if pixel belongs to Top Purple Lily
      // Violet/purple petals are within dTopP < 145, y < 220, with b > 90 and r > 70
      const isTopPurple = (dTopP < 135 && y < 215 && b > 80 && r > 65 && g < 140);

      // Check if pixel belongs to Blue Spider Lily
      // Blue petals/filaments are within dBlue < 130 and x > 760 with b > 110 and b > r + 20
      const isBlueLily = (dBlue < 130 && x > 760 && b > 100 && b > r + 15);

      // Check if pixel belongs to Lower Purple Lily
      // Lower purple petals are within dLowP < 135, y >= 195, x > 560 with b > 85 and r > 65
      const isLowerPurple = (dLowP < 135 && y >= 195 && x > 560 && b > 80 && r > 60 && g < 140);

      // Assign to appropriate buffer
      if (isRedLily) {
        bufRed[idx] = r; bufRed[idx+1] = g; bufRed[idx+2] = b; bufRed[idx+3] = a;
      } else if (isTopPurple) {
        bufTopPurple[idx] = r; bufTopPurple[idx+1] = g; bufTopPurple[idx+2] = b; bufTopPurple[idx+3] = a;
      } else if (isBlueLily) {
        bufBlue[idx] = r; bufBlue[idx+1] = g; bufBlue[idx+2] = b; bufBlue[idx+3] = a;
      } else if (isLowerPurple) {
        bufLowerPurple[idx] = r; bufLowerPurple[idx+1] = g; bufLowerPurple[idx+2] = b; bufLowerPurple[idx+3] = a;
      } else {
        // Vines, leaves, buds, floating petals
        bufVines[idx] = r; bufVines[idx+1] = g; bufVines[idx+2] = b; bufVines[idx+3] = a;
      }
    }
  }

  // Save all 5 layer files into public/images/botanical/
  const outDir = path.join(__dirname, '..', 'public', 'images', 'botanical');

  await sharp(bufRed, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_flower_red.png'));
  console.log('Saved layer_flower_red.png');

  await sharp(bufTopPurple, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_flower_top_purple.png'));
  console.log('Saved layer_flower_top_purple.png');

  await sharp(bufBlue, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_flower_blue.png'));
  console.log('Saved layer_flower_blue.png');

  await sharp(bufLowerPurple, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_flower_lower_purple.png'));
  console.log('Saved layer_flower_lower_purple.png');

  await sharp(bufVines, { raw: { width, height, channels } }).png().toFile(path.join(outDir, 'layer_vines_foliage.png'));
  console.log('Saved layer_vines_foliage.png');
}

createLayers().catch(console.error);

