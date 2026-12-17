const sharp = require('sharp');
const path = require('path');

const masterPath = path.join(__dirname, '..', 'public', 'images', 'botanical', 'hero-botanical-master.png');

async function extractClusters() {
  const master = sharp(masterPath);
  const metadata = await master.metadata();
  console.log('Master dimensions:', metadata.width, metadata.height);

  // Let's define the bounding regions in the 1024x419 master image:
  // 1. Red Spider Lily (far left): x: 20 to 290, y: 70 to 300
  // 2. Top Purple Lily (top middle): x: 260 to 650, y: 30 to 260
  // 3. Blue Spider Lily (far right): x: 740 to 1015, y: 120 to 300
  // 4. Lower Purple Lily (bottom right): x: 530 to 860, y: 200 to 415
  // 5. Connecting stems & vines

  const clusters = [
    { name: 'red_spider_lily_master', left: 25, top: 70, width: 270, height: 235 },
    { name: 'top_purple_lily_master', left: 265, top: 30, width: 380, height: 230 },
    { name: 'blue_spider_lily_master', left: 740, top: 125, width: 272, height: 180 },
    { name: 'lower_purple_lily_master', left: 535, top: 205, width: 320, height: 205 },
  ];

  for (const c of clusters) {
    const outPath = path.join(__dirname, '..', 'public', 'images', 'botanical', `${c.name}.png`);
    await sharp(masterPath)
      .extract({ left: c.left, top: c.top, width: c.width, height: c.height })
      .toFile(outPath);
    console.log(`Saved ${c.name}.png (${c.width}x${c.height})`);
  }
}

extractClusters().catch(console.error);

