const sharp = require('sharp');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'images', 'botanical');
const files = [
  'flower_red_tight.png',
  'flower_top_purple_tight.png',
  'flower_blue_tight.png',
  'flower_lower_purple_tight.png'
];

async function check() {
  for (const f of files) {
    const meta = await sharp(path.join(dir, f)).metadata();
    console.log(f, `${meta.width}x${meta.height}, channels: ${meta.channels}`);
  }
}

check();

