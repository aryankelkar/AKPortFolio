const sharp = require('sharp');
const path = require('path');

const refPath = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de\\.user_uploaded\\media_1793691669903_bcc0d639.jpg';

async function main() {
  const metadata = await sharp(refPath).metadata();
  console.log('Reference Image Metadata:', metadata);
}

main().catch(console.error);

