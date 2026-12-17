const sharp = require('sharp');
const path = require('path');

const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'master_botanical_transparent.png');

async function measureMaster() {
  const meta = await sharp(masterPath).metadata();
  console.log('Master dimensions:', meta.width, 'x', meta.height);
}

measureMaster();

