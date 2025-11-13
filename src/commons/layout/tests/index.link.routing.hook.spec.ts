import { test, expect } from '@playwright/test';

test.describe('Commons Layout Link Routing', () => {
  
  test.beforeEach(async ({ page }) => {
    // /diaries 페이지로 이동 후 레이아웃 로드 대기
    await page.goto('/diaries');
    
    // 페이지가 완전히 로드될 때까지 대기 (data-testid 기반)
    await expect(page.locator('[data-testid="layout-header"]')).toBeVisible({ timeout: 400 });
    await expect(page.locator('[data-testid="layout-navigation"]')).toBeVisible({ timeout: 400 });
  });

  test('로고 클릭 시 일기목록페이지(/diaries)로 이동해야 함', async ({ page }) => {
    // 현재 페이지가 /diaries인지 확인
    expect(page.url()).toContain('/diaries');
    
    // 로고 클릭
    await page.locator('[data-testid="header-logo"]').click();
    
    // /diaries로 이동했는지 확인
    await expect(page).toHaveURL('/diaries');
    
    // 페이지 로드 완료 대기
    await expect(page.locator('[data-testid="layout-header"]')).toBeVisible({ timeout: 400 });
  });

  test('일기보관함 탭 클릭 시 일기목록페이지(/diaries)로 이동하고 액티브 상태가 되어야 함', async ({ page }) => {
    // 일기보관함 탭 클릭
    await page.locator('[data-testid="nav-tab-diaries"]').click();
    
    // /diaries로 이동했는지 확인
    await expect(page).toHaveURL('/diaries');
    
    // 일기보관함 탭이 액티브 상태인지 확인
    const diariesTab = page.locator('[data-testid="nav-tab-diaries"]');
    await expect(diariesTab).toHaveClass(/tabActive/);
    
    // 일기보관함 탭 텍스트가 액티브 스타일인지 확인
    const diariesTabText = page.locator('[data-testid="nav-tab-diaries-text"]');
    await expect(diariesTabText).toHaveClass(/tabText/);
    
    // 사진보관함 탭은 비활성 상태인지 확인
    const picturesTab = page.locator('[data-testid="nav-tab-pictures"]');
    await expect(picturesTab).not.toHaveClass(/tabActive/);
    
    const picturesTabText = page.locator('[data-testid="nav-tab-pictures-text"]');
    await expect(picturesTabText).toHaveClass(/tabTextInactive/);
  });

  test.skip('사진보관함 탭 클릭 시 사진목록페이지(/pictures)로 이동하고 액티브 상태가 되어야 함', async ({ page }) => {
    // 요구사항에 따라 /pictures 테스트는 skip
    // 사진보관함 탭 클릭
    await page.locator('[data-testid="nav-tab-pictures"]').click();
    
    // /pictures로 이동했는지 확인
    await expect(page).toHaveURL('/pictures');
    
    // 사진보관함 탭이 액티브 상태인지 확인
    const picturesTab = page.locator('[data-testid="nav-tab-pictures"]');
    await expect(picturesTab).toHaveClass(/tabActive/);
    
    // 사진보관함 탭 텍스트가 액티브 스타일인지 확인
    const picturesTabText = page.locator('[data-testid="nav-tab-pictures-text"]');
    await expect(picturesTabText).toHaveClass(/tabText/);
    
    // 일기보관함 탭은 비활성 상태인지 확인
    const diariesTab = page.locator('[data-testid="nav-tab-diaries"]');
    await expect(diariesTab).not.toHaveClass(/tabActive/);
    
    const diariesTabText = page.locator('[data-testid="nav-tab-diaries-text"]');
    await expect(diariesTabText).toHaveClass(/tabTextInactive/);
  });

  test('네비게이션 탭들이 클릭 가능한 상태(cursor: pointer)여야 함', async ({ page }) => {
    // 일기보관함 탭이 포인터 커서를 가지는지 확인
    const diariesTab = page.locator('[data-testid="nav-tab-diaries"]');
    await expect(diariesTab).toHaveCSS('cursor', 'pointer');
    
    // 사진보관함 탭이 포인터 커서를 가지는지 확인
    const picturesTab = page.locator('[data-testid="nav-tab-pictures"]');
    await expect(picturesTab).toHaveCSS('cursor', 'pointer');
  });

  test('헤더 로고가 클릭 가능한 상태(cursor: pointer)여야 함', async ({ page }) => {
    // 로고가 포인터 커서를 가지는지 확인
    const logo = page.locator('[data-testid="header-logo"]');
    await expect(logo).toHaveCSS('cursor', 'pointer');
  });

});
