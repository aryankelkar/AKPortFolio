const sharp = require('sharp');
const path = require('path');

async function diff() {
  const master = await sharp(path.join(__dirname, '..', 'public', 'images', 'botanical', 'hero-botanical-master.png')).raw().toBuffer();
  const recomp = await sharp(path.join(__dirname, 'recomposed_test.png')).raw().toBuffer();

  let diffCount = 0;
  for (let i = 0; i < master.length; i++) {
    if (master[i] !== recomp[i]) diffCount++;
  }
  console.log(`Diff byte count: ${diffCount} out of ${master.length} (${(diffCount/master.length*100).toFixed(3)}%)`);
}

diff().catch(console.error);

