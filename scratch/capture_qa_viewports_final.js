const { chromium } = require('playwright');
const path = require('path');

async function captureAllViewports() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const outDir = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\e7ebe58f-d59b-459f-9461-6a84e169d0de';

  const viewports = [
    { name: '1920', width: 1920, height: 1080 },
    { name: '768', width: 768, height: 1024 },
    { name: 'mobile', width: 390, height: 844 },
  ];

  for (const vp of viewports) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(6500); // allow animation to settle
    await page.screenshot({ path: path.join(outDir, `qa_entangled_final_${vp.name}.png`), fullPage: false });
    console.log(`Captured qa_entangled_final_${vp.name}.png`);
    await page.close();
  }

  await browser.close();
  console.log('Multi-viewport captures complete!');
}

captureAllViewports().catch((err) => {
  console.error(err);
  process.exit(1);
});

