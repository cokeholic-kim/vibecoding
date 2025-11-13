import { useRouter, usePathname } from 'next/navigation';
import { useCallback } from 'react';
import { ROUTES } from '../../constants/url';

/**
 * 링크 라우팅 훅
 * 레이아웃의 네비게이션과 헤더의 클릭 이벤트 및 액티브 상태를 관리합니다.
 */
export const useLinkRouting = () => {
  const router = useRouter();
  const pathname = usePathname();

  // 현재 경로에 따른 액티브 상태 계산
  const isActiveTab = useCallback((route: string): boolean => {
    return pathname === route;
  }, [pathname]);

  // 헤더 로고 클릭 핸들러
  const handleLogoClick = useCallback(() => {
    router.push(ROUTES.DIARIES.LIST);
  }, [router]);

  // 일기보관함 탭 클릭 핸들러
  const handleDiariesTabClick = useCallback(() => {
    router.push(ROUTES.DIARIES.LIST);
  }, [router]);

  // 사진보관함 탭 클릭 핸들러
  const handlePicturesTabClick = useCallback(() => {
    router.push(ROUTES.PICTURES.LIST);
  }, [router]);

  // 탭별 액티브 상태
  const isDiariesActive = isActiveTab(ROUTES.DIARIES.LIST);
  const isPicturesActive = isActiveTab(ROUTES.PICTURES.LIST);

  // 탭별 CSS 클래스 계산
  const getDiariesTabClass = useCallback((): string => {
    return isDiariesActive ? 'tabActive' : '';
  }, [isDiariesActive]);

  const getPicturesTabClass = useCallback((): string => {
    return isPicturesActive ? 'tabActive' : '';
  }, [isPicturesActive]);

  const getDiariesTabTextClass = useCallback((): string => {
    return isDiariesActive ? 'tabText' : 'tabTextInactive';
  }, [isDiariesActive]);

  const getPicturesTabTextClass = useCallback((): string => {
    return isPicturesActive ? 'tabText' : 'tabTextInactive';
  }, [isPicturesActive]);

  return {
    // 상태
    isDiariesActive,
    isPicturesActive,
    
    // 클릭 핸들러
    handleLogoClick,
    handleDiariesTabClick,
    handlePicturesTabClick,
    
    // CSS 클래스 헬퍼
    getDiariesTabClass,
    getPicturesTabClass,
    getDiariesTabTextClass,
    getPicturesTabTextClass,
    
    // 유틸리티
    isActiveTab,
    currentPath: pathname,
  };
};
