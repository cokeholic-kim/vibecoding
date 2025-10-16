/**
 * URL 경로 관리 시스템
 * 모든 URL 경로와 관련 메타데이터를 중앙에서 관리
 */

// URL 경로 상수
export const ROUTES = {
  // 인증 관련
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
  },
  
  // 일기 관련
  DIARIES: {
    LIST: '/diaries',
    DETAIL: '/diaries/[id]',
  },
  
  // 사진 관련
  PICTURES: {
    LIST: '/pictures',
  },
} as const;

// 접근 권한 타입
export enum AccessLevel {
  PUBLIC = 'PUBLIC',        // 누구나 접근 가능
  MEMBER_ONLY = 'MEMBER_ONLY', // 회원 전용
}

// UI 컴포넌트 노출 설정 타입
export interface UIVisibility {
  header: {
    show: boolean;
    logo: boolean;
    darkModeToggle: boolean;
  };
  banner: boolean;
  navigation: boolean;
  footer: boolean;
}

// 페이지 메타데이터 인터페이스
export interface PageMetadata {
  path: string;
  accessLevel: AccessLevel;
  uiVisibility: UIVisibility;
  title?: string;
  description?: string;
}

// 페이지별 메타데이터 설정
export const PAGE_METADATA: Record<string, PageMetadata> = {
  // 로그인 페이지
  [ROUTES.AUTH.LOGIN]: {
    path: ROUTES.AUTH.LOGIN,
    accessLevel: AccessLevel.PUBLIC,
    title: '로그인',
    description: '로그인 페이지',
    uiVisibility: {
      header: {
        show: false,
        logo: false,
        darkModeToggle: false,
      },
      banner: false,
      navigation: false,
      footer: false,
    },
  },
  
  // 회원가입 페이지
  [ROUTES.AUTH.SIGNUP]: {
    path: ROUTES.AUTH.SIGNUP,
    accessLevel: AccessLevel.PUBLIC,
    title: '회원가입',
    description: '회원가입 페이지',
    uiVisibility: {
      header: {
        show: false,
        logo: false,
        darkModeToggle: false,
      },
      banner: false,
      navigation: false,
      footer: false,
    },
  },
  
  // 일기 목록 페이지
  [ROUTES.DIARIES.LIST]: {
    path: ROUTES.DIARIES.LIST,
    accessLevel: AccessLevel.PUBLIC,
    title: '일기 목록',
    description: '일기 목록 페이지',
    uiVisibility: {
      header: {
        show: true,
        logo: true,
        darkModeToggle: false,
      },
      banner: true,
      navigation: true,
      footer: true,
    },
  },
  
  // 일기 상세 페이지 (템플릿)
  [ROUTES.DIARIES.DETAIL]: {
    path: ROUTES.DIARIES.DETAIL,
    accessLevel: AccessLevel.MEMBER_ONLY,
    title: '일기 상세',
    description: '일기 상세 페이지',
    uiVisibility: {
      header: {
        show: true,
        logo: true,
        darkModeToggle: false,
      },
      banner: false,
      navigation: false,
      footer: true,
    },
  },
  
  // 사진 목록 페이지
  [ROUTES.PICTURES.LIST]: {
    path: ROUTES.PICTURES.LIST,
    accessLevel: AccessLevel.PUBLIC,
    title: '사진 목록',
    description: '사진 목록 페이지',
    uiVisibility: {
      header: {
        show: true,
        logo: true,
        darkModeToggle: false,
      },
      banner: true,
      navigation: true,
      footer: true,
    },
  },
} as const;

// 다이나믹 라우팅 헬퍼 함수들
export const createDiaryDetailPath = (id: string | number): string => {
  return ROUTES.DIARIES.DETAIL.replace('[id]', String(id));
};

// URL 파라미터 추출 헬퍼
export const extractDiaryId = (path: string): string | null => {
  const match = path.match(/^\/diaries\/(.+)$/);
  return match ? match[1] : null;
};

// 경로 매칭 헬퍼 함수
export const matchRoute = (currentPath: string, routePath: string): boolean => {
  if (routePath.includes('[id]')) {
    const pattern = routePath.replace('[id]', '([^/]+)');
    const regex = new RegExp(`^${pattern}$`);
    return regex.test(currentPath);
  }
  return currentPath === routePath;
};

// 현재 경로의 메타데이터 가져오기
export const getCurrentPageMetadata = (currentPath: string): PageMetadata | null => {
  // 정확한 경로 매칭 먼저 시도
  if (PAGE_METADATA[currentPath]) {
    return PAGE_METADATA[currentPath];
  }
  
  // 다이나믹 라우팅 경로 매칭
  for (const [routePath, metadata] of Object.entries(PAGE_METADATA)) {
    if (matchRoute(currentPath, routePath)) {
      return metadata;
    }
  }
  
  return null;
};

// 접근 권한 확인 헬퍼
export const checkAccess = (
  currentPath: string, 
  isAuthenticated: boolean = false
): boolean => {
  const metadata = getCurrentPageMetadata(currentPath);
  
  if (!metadata) {
    return false; // 정의되지 않은 경로는 접근 불가
  }
  
  switch (metadata.accessLevel) {
    case AccessLevel.PUBLIC:
      return true;
    case AccessLevel.MEMBER_ONLY:
      return isAuthenticated;
    default:
      return false;
  }
};

// UI 컴포넌트 노출 여부 확인 헬퍼
export const getUIVisibility = (currentPath: string): UIVisibility | null => {
  const metadata = getCurrentPageMetadata(currentPath);
  return metadata?.uiVisibility || null;
};

// 모든 경로 목록 가져오기
export const getAllRoutes = (): string[] => {
  const routes: string[] = [];
  
  const extractRoutes = (obj: Record<string, unknown>): void => {
    for (const value of Object.values(obj)) {
      if (typeof value === 'string') {
        routes.push(value);
      } else if (typeof value === 'object' && value !== null) {
        extractRoutes(value as Record<string, unknown>);
      }
    }
  };
  
  extractRoutes(ROUTES);
  return routes;
};

// 공개 경로 목록 가져오기
export const getPublicRoutes = (): string[] => {
  return Object.entries(PAGE_METADATA)
    .filter(([, metadata]) => metadata.accessLevel === AccessLevel.PUBLIC)
    .map(([path]) => path);
};

// 회원 전용 경로 목록 가져오기
export const getMemberOnlyRoutes = (): string[] => {
  return Object.entries(PAGE_METADATA)
    .filter(([, metadata]) => metadata.accessLevel === AccessLevel.MEMBER_ONLY)
    .map(([path]) => path);
};

// 네비게이션 링크 생성 헬퍼
export const createNavigationLink = (
  routePath: string,
  params?: Record<string, string | number>
): string => {
  let path = routePath;
  
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      path = path.replace(`[${key}]`, String(value));
    }
  }
  
  return path;
};

// 타입 정의
export type RouteKey = keyof typeof ROUTES;
export type AuthRouteKey = keyof typeof ROUTES.AUTH;
export type DiariesRouteKey = keyof typeof ROUTES.DIARIES;
export type PicturesRouteKey = keyof typeof ROUTES.PICTURES;

// 유틸리티 타입
export type StaticRoute = string;
export type DynamicRoute = string;
export type RouteParams = Record<string, string | number>;

// 경로 검증 헬퍼
export const isValidRoute = (path: string): boolean => {
  const allRoutes = getAllRoutes();
  return allRoutes.some(route => matchRoute(path, route));
};

// 브레드크럼 생성 헬퍼
export const generateBreadcrumbs = (currentPath: string): Array<{
  label: string;
  path: string;
  isActive: boolean;
}> => {
  const breadcrumbs: Array<{
    label: string;
    path: string;
    isActive: boolean;
  }> = [];
  
  const pathSegments = currentPath.split('/').filter(Boolean);
  let currentSegmentPath = '';
  
  for (let i = 0; i < pathSegments.length; i++) {
    currentSegmentPath += `/${pathSegments[i]}`;
    const metadata = getCurrentPageMetadata(currentSegmentPath);
    
    if (metadata) {
      breadcrumbs.push({
        label: metadata.title || pathSegments[i],
        path: currentSegmentPath,
        isActive: i === pathSegments.length - 1,
      });
    }
  }
  
  return breadcrumbs;
};
