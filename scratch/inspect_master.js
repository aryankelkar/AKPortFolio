const sharp = require('sharp');
const path = require('path');

const masterPath = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de\\.user_uploaded\\media_1793690130930_604278d1.png';

async function main() {
  const image = sharp(masterPath);
  const metadata = await image.metadata();
  console.log('Metadata:', metadata);

  // Copy to public/images/botanical/hero-botanical-master.png
  await image.toFile(path.join(__dirname, '..', 'public', 'images', 'botanical', 'hero-botanical-master.png'));
  console.log('Copied to public/images/botanical/hero-botanical-master.png');
}

main().catch(console.error);

