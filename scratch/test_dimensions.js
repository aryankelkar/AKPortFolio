const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000');
  await page.waitForTimeout(6200);

  // Take current screenshot
  const h1 = await page.$('h1[aria-label="Aryan Kelkar."]');
  await h1.screenshot({ path: path.join(__dirname, 'dim_current_128_144.png') });

  // Test 154% 172% none
  await page.evaluate(() => {
    const svgs = document.querySelectorAll('h1[aria-label="Aryan Kelkar."] svg');
    svgs.forEach(s => {
      s.className.baseVal = s.className.baseVal.replace('w-[128%]', 'w-[154%]').replace('h-[144%]', 'h-[172%]');
      s.setAttribute('preserveAspectRatio', 'none');
    });
  });
  await page.waitForTimeout(200);
  await h1.screenshot({ path: path.join(__dirname, 'dim_test_154_172_none.png') });

  // Test 150% 165% meet
  await page.evaluate(() => {
    const svgs = document.querySelectorAll('h1[aria-label="Aryan Kelkar."] svg');
    svgs.forEach(s => {
      s.className.baseVal = s.className.baseVal.replace('w-[154%]', 'w-[150%]').replace('h-[172%]', 'h-[165%]');
      s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    });
  });
  await page.waitForTimeout(200);
  await h1.screenshot({ path: path.join(__dirname, 'dim_test_150_165_meet.png') });

  await browser.close();
  console.log('Saved comparison screenshots!');
})().catch(console.error);

