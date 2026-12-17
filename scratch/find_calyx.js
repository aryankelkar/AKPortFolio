const sharp = require('sharp');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'images', 'botanical');

async function findCalyx(filename, name) {
  const { data, info } = await sharp(path.join(dir, filename)).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // Let's find green/olive stem pixels or the base of petals
  // For red spider lily: calyx is olive-green/brown (#505530) under the red petals
  // For purple lilies: calyx is where the green stem meets the petals
  console.log(`${name} (${width}x${height}):`);
  
  // Find center of mass of non-transparent pixels
  let sumX = 0, sumY = 0, count = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      if (data[idx + 3] > 50) {
        sumX += x;
        sumY += y;
        count++;
      }
    }
  }
  console.log(`  Center of mass: (${(sumX/count).toFixed(1)}, ${(sumY/count).toFixed(1)})`);
}

async function run() {
  await findCalyx('flower_red_tight.png', 'Red Lily');
  await findCalyx('flower_top_purple_tight.png', 'Top Purple Lily');
  await findCalyx('flower_blue_tight.png', 'Blue Lily');
  await findCalyx('flower_lower_purple_tight.png', 'Lower Purple Lily');
}

run();

