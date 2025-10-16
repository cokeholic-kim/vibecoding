/**
 * 색상 토큰 시스템
 * 라이트/다크 모드를 지원하는 색상 상수 정의
 */

// 기본 색상 팔레트 (Figma Foundation 기반)
export const COLORS = {
  // Primary Colors (Figma 파운데이션 기반 - 파란색 계열)
  primary: {
    50: '#f0f7ff',  // Figma Title 배경색 기반
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
    950: '#082f49',
  },
  
  // Secondary Colors
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },
  
  // Neutral Colors
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a',
  },
  
  // Success Colors
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
    950: '#052e16',
  },
  
  // Warning Colors
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
    950: '#451a03',
  },
  
  // Error Colors
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
    950: '#450a0a',
  },
  
  // Info Colors
  info: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554',
  },
  
  // Accent Colors (Figma Foundation 기반)
  accent: {
    // Mobile 칩 색상 계열 (녹색)
    mobile: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#12b75f',  // Figma Mobile 칩 색상
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
      950: '#052e16',
    },
    // Web 칩 색상 계열 (오렌지)
    web: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#ffb300',  // Figma Web 칩 색상
      600: '#ea580c',
      700: '#c2410c',
      800: '#9a3412',
      900: '#7c2d12',
      950: '#431407',
    },
  },
  
  // Brand Colors (프로젝트 브랜드 색상)
  brand: {
    // 기본 브랜드 색상 (Figma 파운데이션 기반)
    primary: '#f0f7ff',    // Figma Title 배경색
    secondary: '#ffffff',   // Figma 기본 배경색
    accent: '#12b75f',     // Figma Mobile 칩 색상
    highlight: '#ffb300',  // Figma Web 칩 색상
  },
} as const;

// 시맨틱 색상 토큰 (Figma Foundation 기반)
export const SEMANTIC_COLORS = {
  // Background Colors
  background: {
    primary: 'var(--color-background-primary)',
    secondary: 'var(--color-background-secondary)',
    tertiary: 'var(--color-background-tertiary)',
    inverse: 'var(--color-background-inverse)',
    brand: 'var(--color-background-brand)',        // Figma Title 배경
    surface: 'var(--color-background-surface)',    // Figma 기본 배경
  },
  
  // Text Colors
  text: {
    primary: 'var(--color-text-primary)',
    secondary: 'var(--color-text-secondary)',
    tertiary: 'var(--color-text-tertiary)',
    inverse: 'var(--color-text-inverse)',
    disabled: 'var(--color-text-disabled)',
    onBrand: 'var(--color-text-on-brand)',        // 브랜드 배경 위 텍스트
    onAccent: 'var(--color-text-on-accent)',      // 액센트 배경 위 텍스트
  },
  
  // Border Colors
  border: {
    primary: 'var(--color-border-primary)',
    secondary: 'var(--color-border-secondary)',
    focus: 'var(--color-border-focus)',
    error: 'var(--color-border-error)',
    brand: 'var(--color-border-brand)',
  },
  
  // Interactive Colors
  interactive: {
    primary: 'var(--color-interactive-primary)',
    primaryHover: 'var(--color-interactive-primary-hover)',
    primaryActive: 'var(--color-interactive-primary-active)',
    secondary: 'var(--color-interactive-secondary)',
    secondaryHover: 'var(--color-interactive-secondary-hover)',
    secondaryActive: 'var(--color-interactive-secondary-active)',
    mobile: 'var(--color-interactive-mobile)',      // Mobile 칩 색상
    mobileHover: 'var(--color-interactive-mobile-hover)',
    web: 'var(--color-interactive-web)',           // Web 칩 색상
    webHover: 'var(--color-interactive-web-hover)',
  },
  
  // Status Colors
  status: {
    success: 'var(--color-status-success)',
    warning: 'var(--color-status-warning)',
    error: 'var(--color-status-error)',
    info: 'var(--color-status-info)',
  },
  
  // Brand Colors (Figma Foundation 기반)
  brand: {
    primary: 'var(--color-brand-primary)',
    secondary: 'var(--color-brand-secondary)',
    accent: 'var(--color-brand-accent)',
    highlight: 'var(--color-brand-highlight)',
  },
} as const;

// 색상 유틸리티 타입
export type ColorScale = keyof typeof COLORS.primary;
export type ColorFamily = keyof typeof COLORS;
export type SemanticColorCategory = keyof typeof SEMANTIC_COLORS;

// 색상 헬퍼 함수
export const getColor = (family: ColorFamily, scale: ColorScale) => {
  return COLORS[family][scale];
};

export const getSemanticColor = (category: SemanticColorCategory, variant: string) => {
  return SEMANTIC_COLORS[category][variant as keyof typeof SEMANTIC_COLORS[typeof category]];
};

// CSS 변수명 생성 헬퍼
export const createCSSVariable = (name: string) => `var(--${name})`;

// 색상 토큰 매핑 (CSS 변수와 실제 색상값 매핑) - Figma Foundation 기반
export const COLOR_TOKENS = {
  // Light mode defaults (Figma Foundation 기반)
  light: {
    // Background Colors
    'color-background-primary': COLORS.neutral[50],
    'color-background-secondary': COLORS.neutral[100],
    'color-background-tertiary': COLORS.neutral[200],
    'color-background-inverse': COLORS.neutral[900],
    'color-background-brand': COLORS.brand.primary,      // #f0f7ff (Figma Title 배경)
    'color-background-surface': COLORS.brand.secondary,   // #ffffff (Figma 기본 배경)
    
    // Text Colors
    'color-text-primary': COLORS.neutral[900],           // #000000 (Figma 기본 텍스트)
    'color-text-secondary': '#777777',                   // Figma Component 텍스트 색상
    'color-text-tertiary': COLORS.neutral[500],
    'color-text-inverse': COLORS.neutral[50],
    'color-text-disabled': COLORS.neutral[400],
    'color-text-on-brand': COLORS.neutral[900],          // 브랜드 배경 위 텍스트
    'color-text-on-accent': COLORS.neutral[50],          // 액센트 배경 위 텍스트 (흰색)
    
    // Border Colors
    'color-border-primary': COLORS.neutral[300],
    'color-border-secondary': COLORS.neutral[200],
    'color-border-focus': COLORS.primary[500],
    'color-border-error': COLORS.error[500],
    'color-border-brand': COLORS.primary[300],
    
    // Interactive Colors
    'color-interactive-primary': COLORS.primary[600],
    'color-interactive-primary-hover': COLORS.primary[700],
    'color-interactive-primary-active': COLORS.primary[800],
    'color-interactive-secondary': COLORS.secondary[600],
    'color-interactive-secondary-hover': COLORS.secondary[700],
    'color-interactive-secondary-active': COLORS.secondary[800],
    'color-interactive-mobile': COLORS.accent.mobile[500],      // #12b75f (Figma Mobile 칩)
    'color-interactive-mobile-hover': COLORS.accent.mobile[600],
    'color-interactive-web': COLORS.accent.web[500],           // #ffb300 (Figma Web 칩)
    'color-interactive-web-hover': COLORS.accent.web[600],
    
    // Status Colors
    'color-status-success': COLORS.success[600],
    'color-status-warning': COLORS.warning[600],
    'color-status-error': COLORS.error[600],
    'color-status-info': COLORS.info[600],
    
    // Brand Colors
    'color-brand-primary': COLORS.brand.primary,        // #f0f7ff
    'color-brand-secondary': COLORS.brand.secondary,     // #ffffff
    'color-brand-accent': COLORS.brand.accent,          // #12b75f
    'color-brand-highlight': COLORS.brand.highlight,     // #ffb300
  },
  
  // Dark mode overrides (Figma Foundation 기반)
  dark: {
    // Background Colors
    'color-background-primary': COLORS.neutral[950],
    'color-background-secondary': COLORS.neutral[900],
    'color-background-tertiary': COLORS.neutral[800],
    'color-background-inverse': COLORS.neutral[50],
    'color-background-brand': COLORS.neutral[900],           // 다크 모드에서 브랜드 배경
    'color-background-surface': COLORS.neutral[950],         // 다크 모드에서 기본 배경
    
    // Text Colors
    'color-text-primary': COLORS.neutral[50],
    'color-text-secondary': COLORS.neutral[300],
    'color-text-tertiary': COLORS.neutral[500],
    'color-text-inverse': COLORS.neutral[900],
    'color-text-disabled': COLORS.neutral[600],
    'color-text-on-brand': COLORS.neutral[50],               // 다크 모드 브랜드 배경 위 텍스트
    'color-text-on-accent': COLORS.neutral[50],              // 다크 모드 액센트 배경 위 텍스트
    
    // Border Colors
    'color-border-primary': COLORS.neutral[700],
    'color-border-secondary': COLORS.neutral[800],
    'color-border-focus': COLORS.primary[400],
    'color-border-error': COLORS.error[400],
    'color-border-brand': COLORS.primary[600],
    
    // Interactive Colors
    'color-interactive-primary': COLORS.primary[500],
    'color-interactive-primary-hover': COLORS.primary[400],
    'color-interactive-primary-active': COLORS.primary[300],
    'color-interactive-secondary': COLORS.secondary[400],
    'color-interactive-secondary-hover': COLORS.secondary[300],
    'color-interactive-secondary-active': COLORS.secondary[200],
    'color-interactive-mobile': COLORS.accent.mobile[400],    // 다크 모드 Mobile 칩
    'color-interactive-mobile-hover': COLORS.accent.mobile[300],
    'color-interactive-web': COLORS.accent.web[400],         // 다크 모드 Web 칩
    'color-interactive-web-hover': COLORS.accent.web[300],
    
    // Status Colors
    'color-status-success': COLORS.success[400],
    'color-status-warning': COLORS.warning[400],
    'color-status-error': COLORS.error[400],
    'color-status-info': COLORS.info[400],
    
    // Brand Colors (다크 모드)
    'color-brand-primary': COLORS.neutral[900],              // 다크 모드 브랜드 primary
    'color-brand-secondary': COLORS.neutral[950],            // 다크 모드 브랜드 secondary
    'color-brand-accent': COLORS.accent.mobile[400],         // 다크 모드 브랜드 accent
    'color-brand-highlight': COLORS.accent.web[400],         // 다크 모드 브랜드 highlight
  },
} as const;
