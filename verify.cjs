const { chromium } = require('playwright');
const path = require('path');
const scratchpad = 'C:\\Users\\PC\\AppData\\Local\\Temp\\claude\\C--Users-PC\\1038a9a7-aed7-4082-a5aa-7d2ca81b2949\\scratchpad';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const ss = (name) => page.screenshot({ path: path.join(scratchpad, name) });

  // 1. 홈 화면
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  await ss('step1-home.png');
  console.log('STEP1: 홈 화면 로드 완료');

  const input = page.locator('input');
  console.log('검색창 존재:', await input.count() > 0);

  // 2. ehdtlt20404-rgb 검색
  await input.fill('ehdtlt20404-rgb');
  await ss('step2-input.png');
  await page.locator('button[type="submit"]').click();
  console.log('STEP2: 검색 버튼 클릭');

  // 로딩 대기
  try {
    await page.waitForSelector('.animate-spin', { timeout: 3000 });
    await ss('step3-loading.png');
    console.log('STEP3: 로딩 스피너 확인');
  } catch(e) { console.log('STEP3: 스피너 빠르게 지남'); }

  // 포트폴리오 대기
  try {
    await page.waitForSelector('img[alt="ehdtlt20404-rgb"]', { timeout: 20000 });
    await ss('step4-portfolio.png');
    const links = await page.locator('a[href*="github.com"]').count();
    console.log('STEP4: 포트폴리오 성공. 레포 링크 수:', links);
  } catch(e) {
    await ss('step4-fail.png');
    const txt = await page.locator('body').innerText();
    console.log('STEP4: 실패. 텍스트:', txt.slice(0, 300));
  }

  // 프로브: 빈 입력 비활성화
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  const disabled = await page.locator('button[type="submit"]').isDisabled();
  console.log('PROBE: 빈 입력 버튼 비활성화:', disabled);
  await ss('step5-probe.png');

  await browser.close();
  console.log('DONE');
})();
