const sharp = require('sharp');
const path = require('path');

const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'hero-botanical-master.png');

async function findFlowerDetails() {
  const { data, info } = await sharp(masterPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // Let's inspect the centers of each flower:
  // 1. Red Spider Lily receptacle center (where the red petals join):
  // Let's search around x: 140-200, y: 150-220 for the center of red petals
  // 2. Top Purple Lily center:
  // Around x: 450-520, y: 120-180
  // 3. Blue Spider Lily receptacle:
  // Around x: 880-940, y: 170-230
  // 4. Lower Purple Lily center:
  // Around x: 700-760, y: 280-340

  console.log('Master image loaded successfully.');
}

findFlowerDetails().catch(console.error);

