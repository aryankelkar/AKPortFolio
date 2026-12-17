const sharp = require('sharp');
const path = require('path');

const outDir = path.join(__dirname, '..', 'public', 'images', 'botanical');

async function testRecompose() {
  const comp = await sharp(path.join(outDir, 'layer_vines_foliage.png'))
    .composite([
      { input: path.join(outDir, 'layer_flower_red.png') },
      { input: path.join(outDir, 'layer_flower_top_purple.png') },
      { input: path.join(outDir, 'layer_flower_blue.png') },
      { input: path.join(outDir, 'layer_flower_lower_purple.png') },
    ])
    .png()
    .toFile(path.join(__dirname, 'recomposed_test.png'));

  console.log('Recomposed test saved.');
}

testRecompose().catch(console.error);

