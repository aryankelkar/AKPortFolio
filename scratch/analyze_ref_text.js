const sharp = require('sharp');
const path = require('path');

const refPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'reference_hero_target.jpg');
const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'master_botanical_transparent.png');

async function extractOnlyLetters() {
  // In reference_hero_target.jpg (1024x576):
  // The master artwork is at top: 78px, left: 0px.
  // Can we extract the text layer from reference_hero_target.jpg by subtracting or masking?
  // Let's inspect reference_hero_target.jpg closely.
  const ref = sharp(refPath);
  const refMeta = await ref.metadata();
  console.log('Ref meta:', refMeta.width, 'x', refMeta.height);
}

extractOnlyLetters();

