const { chromium } = require('playwright');
const path = require('path');
const scratchpad = 'C:\\Users\\PC\\AppData\\Local\\Temp\\claude\\C--Users-PC\\1038a9a7-aed7-4082-a5aa-7d2ca81b2949\\scratchpad';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) });
  page.on('pageerror', err => errors.push(err.message));

  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  await page.locator('input').fill('ehdtlt20404-rgb');
  await page.locator('button[type="submit"]').click();
  await page.waitForSelector('img[alt="ehdtlt20404-rgb"]', { timeout: 20000 });
  console.log('포트폴리오 로드 완료');

  // PDF 버튼 클릭
  await page.locator('button:has-text("PDF 저장")').click();
  console.log('PDF 버튼 클릭');
  await page.waitForTimeout(8000);

  console.log('콘솔 에러:', errors);
  await page.screenshot({ path: path.join(scratchpad, 'pdf-test.png') });

  await browser.close();
})();
