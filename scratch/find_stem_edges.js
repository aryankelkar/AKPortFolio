const sharp = require('sharp');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'images', 'botanical');

async function findStemEdges(filename, name, renderW, renderH) {
  const { data, info } = await sharp(path.join(dir, filename)).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // Let's find green/olive/woody pixels (r ~ 40-100, g ~ 50-120, b ~ 20-70) on or near the outer border
  const borderPixels = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const a = data[idx + 3];
      if (a > 100) {
        // check if near border
        if (x < 15 || x > width - 15 || y < 15 || y > height - 15) {
          const r = data[idx], g = data[idx+1], b = data[idx+2];
          // is stem?
          if (g > 30 && r > 20 && b < 100 && (g > b || r > b)) {
            borderPixels.push({ x, y, r, g, b });
          }
        }
      }
    }
  }

  // Find lowest y border pixel (bottom exit) and other exits
  borderPixels.sort((a, b) => b.y - a.y);
  console.log(`${name}:`);
  console.log(`  Top 3 lowest edge stem points:`, borderPixels.slice(0, 3));
  borderPixels.sort((a, b) => a.x - b.x);
  console.log(`  Top 3 leftmost edge stem points:`, borderPixels.slice(0, 3));
}

async function run() {
  await findStemEdges('flower_red_tight.png', 'Red Lily', 155, 128);
  await findStemEdges('flower_top_purple_tight.png', 'Top Purple', 140, 137);
  await findStemEdges('flower_blue_tight.png', 'Blue Lily', 135, 115);
  await findStemEdges('flower_lower_purple_tight.png', 'Lower Purple', 150, 118);
}

run();

