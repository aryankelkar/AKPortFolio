const sharp = require('sharp');
const path = require('path');

const outDir = path.join(__dirname, '..', 'public', 'images', 'botanical');

async function checkTightAssets() {
  const files = ['flower_red_tight.png', 'flower_top_purple_tight.png', 'flower_blue_tight.png', 'flower_lower_purple_tight.png'];
  for (const f of files) {
    const meta = await sharp(path.join(outDir, f)).metadata();
    console.log(f, meta.width, meta.height);
  }
}

checkTightAssets().catch(console.error);

