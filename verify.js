const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const ss = (name) => page.screenshot({ path: path.join(__dirname, name) });

  // 1. 홈 화면
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  await ss('step1-home.png');
  console.log('STEP1: 홈 화면 로드 완료');
  console.log('Title:', await page.title());

  // 검색창 확인
  const input = await page.locator('input[placeholder*="GitHub"]');
  console.log('검색창 존재:', await input.count() > 0);

  // 2. ehdtlt20404-rgb 입력 후 검색
  await input.fill('ehdtlt20404-rgb');
  await ss('step2-input.png');
  await page.locator('button[type="submit"]').click();
  console.log('STEP2: 검색 버튼 클릭');

  // 로딩 대기
  await page.waitForSelector('.animate-spin', { timeout: 5000 }).catch(() => {});
  await ss('step3-loading.png');
  console.log('STEP3: 로딩 화면');

  // 포트폴리오 렌더링 대기 (최대 15초)
  try {
    await page.waitForSelector('img[alt="ehdtlt20404-rgb"]', { timeout: 15000 });
    console.log('STEP4: 포트폴리오 렌더링 성공');
    await ss('step4-portfolio.png');

    // 주요 항목 확인
    const hasProfile = await page.locator('img[alt="ehdtlt20404-rgb"]').count() > 0;
    const hasRepos = await page.locator('a[href*="github.com"]').count();
    console.log('프로필 이미지:', hasProfile);
    console.log('레포 링크 수:', hasRepos);
  } catch(e) {
    // 에러 상태 캡처
    await ss('step4-error.png');
    const bodyText = await page.locator('body').innerText();
    console.log('에러 또는 타임아웃. 화면 텍스트:', bodyText.slice(0, 300));
  }

  // 3. 빈 아이디 프로브
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  const btn = page.locator('button[type="submit"]');
  const isDisabled = await btn.isDisabled();
  console.log('빈 입력 시 버튼 비활성화:', isDisabled);
  await ss('step5-empty-probe.png');

  await browser.close();
  console.log('DONE');
})();
