/**
 * Typography 토큰 시스템
 * 한글/영문, 모바일/데스크톱을 지원하는 타이포그래피 상수 정의
 */

// 기본 폰트 패밀리 (Figma Foundation 기반)
export const FONT_FAMILIES = {
  // 한글 폰트 (Figma에서 사용하는 SUIT Variable 기반)
  korean: {
    primary: ['SUIT Variable', 'SUIT', 'Pretendard', 'system-ui', '-apple-system', 'sans-serif'],
    secondary: ['Noto Sans KR', 'system-ui', '-apple-system', 'sans-serif'],
    mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
  },
  
  // 영문 폰트
  english: {
    primary: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
    secondary: ['Roboto', 'system-ui', '-apple-system', 'sans-serif'],
    mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
  },
  
  // 시스템 폰트
  system: {
    primary: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
    mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
  },
} as const;

// 폰트 크기 (rem 단위) - Figma Foundation 기반
export const FONT_SIZES = {
  // 모바일 기준
  mobile: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px - Foundation 텍스트 (32px)를 모바일에서 축소
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '2.5rem',  // 40px - Figma 칩 텍스트 크기
    '6xl': '3rem',    // 48px
    '7xl': '3.75rem', // 60px
    '8xl': '4.5rem',  // 72px - Typography(KR) 텍스트를 모바일에서 축소
    '9xl': '6rem',    // 96px
  },
  
  // 데스크톱 기준 (Figma 실제 크기 반영)
  desktop: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2rem',    // 32px - Figma Foundation 텍스트
    '5xl': '2.5rem',  // 40px - Figma 칩 텍스트
    '6xl': '3rem',    // 48px
    '7xl': '4rem',    // 64px
    '8xl': '4.5rem',  // 72px
    '9xl': '6rem',    // 96px - Figma Typography(KR) 텍스트
    '10xl': '8rem',   // 128px
  },
} as const;

// 라인 하이트
export const LINE_HEIGHTS = {
  none: '1',
  tight: '1.25',
  snug: '1.375',
  normal: '1.5',
  relaxed: '1.625',
  loose: '2',
} as const;

// 폰트 웨이트
export const FONT_WEIGHTS = {
  thin: '100',
  extralight: '200',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
} as const;

// 레터 스페이싱
export const LETTER_SPACINGS = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0em',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const;

// 시맨틱 타이포그래피 토큰
export const TYPOGRAPHY_TOKENS = {
  // 헤딩
  heading: {
    h1: {
      mobile: {
        fontSize: 'var(--font-size-mobile-4xl)',
        lineHeight: 'var(--line-height-tight)',
        fontWeight: 'var(--font-weight-bold)',
        letterSpacing: 'var(--letter-spacing-tight)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-6xl)',
        lineHeight: 'var(--line-height-tight)',
        fontWeight: 'var(--font-weight-bold)',
        letterSpacing: 'var(--letter-spacing-tight)',
      },
    },
    h2: {
      mobile: {
        fontSize: 'var(--font-size-mobile-3xl)',
        lineHeight: 'var(--line-height-tight)',
        fontWeight: 'var(--font-weight-bold)',
        letterSpacing: 'var(--letter-spacing-tight)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-5xl)',
        lineHeight: 'var(--line-height-tight)',
        fontWeight: 'var(--font-weight-bold)',
        letterSpacing: 'var(--letter-spacing-tight)',
      },
    },
    h3: {
      mobile: {
        fontSize: 'var(--font-size-mobile-2xl)',
        lineHeight: 'var(--line-height-snug)',
        fontWeight: 'var(--font-weight-semibold)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-4xl)',
        lineHeight: 'var(--line-height-snug)',
        fontWeight: 'var(--font-weight-semibold)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
    h4: {
      mobile: {
        fontSize: 'var(--font-size-mobile-xl)',
        lineHeight: 'var(--line-height-snug)',
        fontWeight: 'var(--font-weight-semibold)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-3xl)',
        lineHeight: 'var(--line-height-snug)',
        fontWeight: 'var(--font-weight-semibold)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
    h5: {
      mobile: {
        fontSize: 'var(--font-size-mobile-lg)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-2xl)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
    h6: {
      mobile: {
        fontSize: 'var(--font-size-mobile-base)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-xl)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
  },
  
  // 본문
  body: {
    large: {
      mobile: {
        fontSize: 'var(--font-size-mobile-lg)',
        lineHeight: 'var(--line-height-relaxed)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-lg)',
        lineHeight: 'var(--line-height-relaxed)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
    medium: {
      mobile: {
        fontSize: 'var(--font-size-mobile-base)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-base)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
    small: {
      mobile: {
        fontSize: 'var(--font-size-mobile-sm)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-sm)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
  },
  
  // 캡션
  caption: {
    large: {
      mobile: {
        fontSize: 'var(--font-size-mobile-sm)',
        lineHeight: 'var(--line-height-snug)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-wide)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-sm)',
        lineHeight: 'var(--line-height-snug)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-wide)',
      },
    },
    small: {
      mobile: {
        fontSize: 'var(--font-size-mobile-xs)',
        lineHeight: 'var(--line-height-snug)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-wide)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-xs)',
        lineHeight: 'var(--line-height-snug)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-wide)',
      },
    },
  },
  
  // 버튼
  button: {
    large: {
      mobile: {
        fontSize: 'var(--font-size-mobile-base)',
        lineHeight: 'var(--line-height-none)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-base)',
        lineHeight: 'var(--line-height-none)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
    medium: {
      mobile: {
        fontSize: 'var(--font-size-mobile-sm)',
        lineHeight: 'var(--line-height-none)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-sm)',
        lineHeight: 'var(--line-height-none)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
    small: {
      mobile: {
        fontSize: 'var(--font-size-mobile-xs)',
        lineHeight: 'var(--line-height-none)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-xs)',
        lineHeight: 'var(--line-height-none)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
  },
  
  // 코드
  code: {
    inline: {
      mobile: {
        fontSize: 'var(--font-size-mobile-sm)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-sm)',
        lineHeight: 'var(--line-height-normal)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
    block: {
      mobile: {
        fontSize: 'var(--font-size-mobile-sm)',
        lineHeight: 'var(--line-height-relaxed)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
      desktop: {
        fontSize: 'var(--font-size-desktop-sm)',
        lineHeight: 'var(--line-height-relaxed)',
        fontWeight: 'var(--font-weight-normal)',
        letterSpacing: 'var(--letter-spacing-normal)',
      },
    },
  },
} as const;

// 타입 정의 (Figma Foundation 기반)
export type FontFamily = keyof typeof FONT_FAMILIES;
export type FontFamilyVariant = keyof typeof FONT_FAMILIES.korean;
export type FontSizeMobile = keyof typeof FONT_SIZES.mobile;
export type FontSizeDesktop = keyof typeof FONT_SIZES.desktop;
export type FontSize = FontSizeMobile | FontSizeDesktop;
export type LineHeight = keyof typeof LINE_HEIGHTS;
export type FontWeight = keyof typeof FONT_WEIGHTS;
export type LetterSpacing = keyof typeof LETTER_SPACINGS;
export type Device = 'mobile' | 'desktop';
export type Language = 'korean' | 'english';

// 헬퍼 함수
export const getFontFamily = (language: Language, variant: FontFamilyVariant) => {
  return FONT_FAMILIES[language][variant].join(', ');
};

export const getFontSize = (device: Device, size: FontSizeMobile | FontSizeDesktop) => {
  return FONT_SIZES[device][size as keyof typeof FONT_SIZES[typeof device]];
};

export const getTypographyStyle = (
  category: keyof typeof TYPOGRAPHY_TOKENS,
  variant: string,
  device: Device
) => {
  const token = TYPOGRAPHY_TOKENS[category][variant as keyof typeof TYPOGRAPHY_TOKENS[typeof category]];
  return token?.[device];
};

// CSS 클래스 생성 헬퍼
export const createTypographyClass = (
  category: string,
  variant: string,
  device?: Device
) => {
  if (device) {
    return `typography-${category}-${variant}-${device}`;
  }
  return `typography-${category}-${variant}`;
};

// 반응형 타이포그래피 스타일 생성
export const createResponsiveTypography = (
  category: keyof typeof TYPOGRAPHY_TOKENS,
  variant: string
) => {
  const mobileStyle = getTypographyStyle(category, variant, 'mobile');
  const desktopStyle = getTypographyStyle(category, variant, 'desktop');
  
  return {
    // 모바일 기본
    ...mobileStyle,
    // 데스크톱 미디어 쿼리
    '@media (min-width: 768px)': desktopStyle,
  };
};

// 언어별 폰트 패밀리 CSS 변수 매핑 (Figma Foundation 기반)
export const FONT_FAMILY_TOKENS = {
  // 한글 폰트 (SUIT Variable 기반)
  'font-family-korean-primary': FONT_FAMILIES.korean.primary.join(', '),
  'font-family-korean-secondary': FONT_FAMILIES.korean.secondary.join(', '),
  'font-family-korean-mono': FONT_FAMILIES.korean.mono.join(', '),
  
  // 영문 폰트
  'font-family-english-primary': FONT_FAMILIES.english.primary.join(', '),
  'font-family-english-secondary': FONT_FAMILIES.english.secondary.join(', '),
  'font-family-english-mono': FONT_FAMILIES.english.mono.join(', '),
  
  // 시스템 폰트
  'font-family-system-primary': FONT_FAMILIES.system.primary.join(', '),
  'font-family-system-mono': FONT_FAMILIES.system.mono.join(', '),
} as const;

// Figma Foundation 스타일 헬퍼 함수
export const getFigmaFoundationStyle = (language: Language = 'korean') => {
  return {
    fontFamily: getFontFamily(language, 'primary'),
    fontSize: FONT_SIZES.mobile['2xl'], // Foundation 텍스트 크기
    fontWeight: FONT_WEIGHTS.extrabold,
    lineHeight: LINE_HEIGHTS.tight,
    '@media (min-width: 768px)': {
      fontSize: FONT_SIZES.desktop['4xl'], // 32px
    },
  };
};

export const getFigmaMainTitleStyle = (language: Language = 'korean') => {
  return {
    fontFamily: getFontFamily(language, 'primary'),
    fontSize: FONT_SIZES.mobile['8xl'], // Typography(KR) 텍스트 크기
    fontWeight: FONT_WEIGHTS.extrabold,
    lineHeight: LINE_HEIGHTS.tight,
    '@media (min-width: 768px)': {
      fontSize: FONT_SIZES.desktop['9xl'], // 96px
    },
  };
};

export const getFigmaChipStyle = (language: Language = 'korean') => {
  return {
    fontFamily: getFontFamily(language, 'primary'),
    fontSize: FONT_SIZES.mobile['5xl'], // 칩 텍스트 크기
    fontWeight: FONT_WEIGHTS.extrabold,
    lineHeight: LINE_HEIGHTS.tight,
    borderRadius: '100px',
    padding: '12px 24px',
    '@media (min-width: 768px)': {
      fontSize: FONT_SIZES.desktop['5xl'], // 40px
    },
  };
};


