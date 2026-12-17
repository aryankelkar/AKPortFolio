const sharp = require('sharp');
const path = require('path');

const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'hero-botanical-master.png');

async function analyze() {
  const { data, info } = await sharp(masterPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  console.log(`Dimensions: ${width}x${height}, channels: ${channels}`);

  let minX = width, maxX = 0, minY = height, maxY = 0;
  let nonZeroCount = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const alpha = data[idx + 3];
      if (alpha > 10) {
        nonZeroCount++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  console.log(`Non-zero pixels: ${nonZeroCount}`);
  console.log(`Bounding Box: left=${minX}, top=${minY}, right=${maxX}, bottom=${maxY}`);
  console.log(`Content Width=${maxX - minX + 1}, Height=${maxY - minY + 1}`);
}

analyze().catch(console.error);

