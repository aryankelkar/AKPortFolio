const sharp = require('sharp');
const path = require('path');

const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'master_botanical_transparent.png');

async function extractTightAssets() {
  const { data, info } = await sharp(masterPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // Let's extract each flower with its exact bounding box
  // 1. Red Spider Lily: around x: 25..280, y: 70..280
  // 2. Top Purple Lily: around x: 380..580, y: 35..240
  // 3. Blue Spider Lily: around x: 800..1015, y: 120..290
  // 4. Lower Purple Lily: around x: 590..840, y: 220..415

  const outDir = path.join(__dirname, '..', 'public', 'images', 'botanical');

  // Red spider lily
  await sharp(masterPath)
    .extract({ left: 25, top: 75, width: 260, height: 215 })
    .png()
    .toFile(path.join(outDir, 'flower_red_tight.png'));
  console.log('Saved flower_red_tight.png (260x215)');

  // Top purple lily
  await sharp(masterPath)
    .extract({ left: 375, top: 35, width: 210, height: 205 })
    .png()
    .toFile(path.join(outDir, 'flower_top_purple_tight.png'));
  console.log('Saved flower_top_purple_tight.png (210x205)');

  // Blue spider lily
  await sharp(masterPath)
    .extract({ left: 805, top: 125, width: 205, height: 175 })
    .png()
    .toFile(path.join(outDir, 'flower_blue_tight.png'));
  console.log('Saved flower_blue_tight.png (205x175)');

  // Lower purple lily
  await sharp(masterPath)
    .extract({ left: 600, top: 225, width: 235, height: 185 })
    .png()
    .toFile(path.join(outDir, 'flower_lower_purple_tight.png'));
  console.log('Saved flower_lower_purple_tight.png (235x185)');
}

extractTightAssets().catch(console.error);

