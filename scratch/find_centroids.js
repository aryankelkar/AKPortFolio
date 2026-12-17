const sharp = require('sharp');
const path = require('path');

const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'hero-botanical-master.png');

async function findCentroids() {
  const { data, info } = await sharp(masterPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  let redSumX = 0, redSumY = 0, redCount = 0;
  let blueSumX = 0, blueSumY = 0, blueCount = 0;
  let purpleTopSumX = 0, purpleTopSumY = 0, purpleTopCount = 0;
  let purpleBotSumX = 0, purpleBotSumY = 0, purpleBotCount = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      if (a < 50) continue;

      // Red spider lily: high r, low g, low b
      if (r > 150 && g < 70 && b < 70) {
        redSumX += x;
        redSumY += y;
        redCount++;
      }

      // Blue spider lily: high b, low r
      if (b > 160 && r < 90 && x > 700) {
        blueSumX += x;
        blueSumY += y;
        blueCount++;
      }

      // Purple lilies: high r, low g, high b
      if (r > 100 && b > 140 && g < 100) {
        if (y < 220 && x < 650) {
          purpleTopSumX += x;
          purpleTopSumY += y;
          purpleTopCount++;
        } else if (y >= 200 && x > 500) {
          purpleBotSumX += x;
          purpleBotSumY += y;
          purpleBotCount++;
        }
      }
    }
  }

  console.log(`Red Spider Lily: center=(${Math.round(redSumX/redCount)}, ${Math.round(redSumY/redCount)}), count=${redCount}`);
  console.log(`Top Purple Lily: center=(${Math.round(purpleTopSumX/purpleTopCount)}, ${Math.round(purpleTopSumY/purpleTopCount)}), count=${purpleTopCount}`);
  console.log(`Blue Spider Lily: center=(${Math.round(blueSumX/blueCount)}, ${Math.round(blueSumY/blueCount)}), count=${blueCount}`);
  console.log(`Lower Purple Lily: center=(${Math.round(purpleBotSumX/purpleBotCount)}, ${Math.round(purpleBotSumY/purpleBotCount)}), count=${purpleBotCount}`);
}

findCentroids().catch(console.error);

