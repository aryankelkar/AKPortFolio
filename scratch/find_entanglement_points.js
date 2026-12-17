const sharp = require('sharp');
const path = require('path');

const refPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'reference_hero_target.jpg');
const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'master_botanical_transparent.png');

async function findIntersections() {
  const refBuf = await sharp(refPath).raw().toBuffer({ resolveWithObject: true });
  const masterBuf = await sharp(masterPath).raw().toBuffer({ resolveWithObject: true });

  // In 1024x576, master starts at y = 78
  // Let's create an image showing where master has non-zero alpha, AND reference has bright text!
  const w = 1024, h = 576;
  const out = Buffer.alloc(w * h * 4, 0);

  // We want to detect in reference_hero_target:
  // Text pixels (bright white/lavender)
  // Master botanical pixels
  // And whether the flower/vine is in FRONT or BEHIND the text!
  for (let y = 0; y < 419; y++) {
    const refY = y + 78;
    for (let x = 0; x < 1024; x++) {
      const mIdx = (y * 1024 + x) * 4;
      const rIdx = (refY * 1024 + x) * 3;

      const mA = masterBuf.data[mIdx + 3];
      if (mA > 30) {
        // Master has botanical pixel here
        const rR = refBuf.data[rIdx];
        const rG = refBuf.data[rIdx + 1];
        const rB = refBuf.data[rIdx + 2];

        // Is reference pixel a botanical pixel or a text pixel?
        // In reference, if text is on TOP of botanical:
        // text is pure white/lavender (#FFFFFF or #C084FC)
        // If botanical is on TOP of text:
        // botanical stem is mossy olive green (#506030) or red/blue/purple petal
        const outIdx = (refY * 1024 + x) * 4;
        out[outIdx] = rR;
        out[outIdx + 1] = rG;
        out[outIdx + 2] = rB;
        out[outIdx + 3] = 255;
      }
    }
  }

  await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(path.join(__dirname, 'botanical_intersections.png'));

  console.log('Saved botanical_intersections.png');
}

findIntersections().catch(console.error);

