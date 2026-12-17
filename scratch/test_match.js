const sharp = require('sharp');
const path = require('path');

const refPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'reference_hero_target.jpg');
const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'master_botanical_transparent.png');

async function testMatch() {
  // Let's overlay master_botanical_transparent.png onto reference_hero_target.jpg with 50% opacity
  // to see exact alignment and offset
  const ref = sharp(refPath);
  const master = await sharp(masterPath).toBuffer();

  // Try different Y offsets: master is 419 high, ref is 576 high.
  // In ref, y goes from 0 to 576. Where does master sit?
  // Let's create an overlay image at y=75
  const composite = await sharp(refPath)
    .composite([
      { input: master, top: 78, left: 0, blend: 'over' }
    ])
    .toFile(path.join(__dirname, 'match_overlay.png'));

  console.log('Created match_overlay.png');
}

testMatch().catch(console.error);

