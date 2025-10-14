import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Legacy colors for backward compatibility
        background: "var(--background)",
        foreground: "var(--foreground)",
        
        // Semantic color tokens
        'bg-primary': 'var(--color-background-primary)',
        'bg-secondary': 'var(--color-background-secondary)',
        'bg-tertiary': 'var(--color-background-tertiary)',
        'bg-inverse': 'var(--color-background-inverse)',
        
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-tertiary': 'var(--color-text-tertiary)',
        'text-inverse': 'var(--color-text-inverse)',
        'text-disabled': 'var(--color-text-disabled)',
        
        'border-primary': 'var(--color-border-primary)',
        'border-secondary': 'var(--color-border-secondary)',
        'border-focus': 'var(--color-border-focus)',
        'border-error': 'var(--color-border-error)',
        
        'interactive-primary': 'var(--color-interactive-primary)',
        'interactive-primary-hover': 'var(--color-interactive-primary-hover)',
        'interactive-primary-active': 'var(--color-interactive-primary-active)',
        'interactive-secondary': 'var(--color-interactive-secondary)',
        'interactive-secondary-hover': 'var(--color-interactive-secondary-hover)',
        'interactive-secondary-active': 'var(--color-interactive-secondary-active)',
        
        'status-success': 'var(--color-status-success)',
        'status-warning': 'var(--color-status-warning)',
        'status-error': 'var(--color-status-error)',
        'status-info': 'var(--color-status-info)',
      },
      
      // Typography tokens
      fontFamily: {
        // Korean fonts
        'korean-primary': 'var(--font-family-korean-primary)',
        'korean-secondary': 'var(--font-family-korean-secondary)',
        'korean-mono': 'var(--font-family-korean-mono)',
        
        // English fonts
        'english-primary': 'var(--font-family-english-primary)',
        'english-secondary': 'var(--font-family-english-secondary)',
        'english-mono': 'var(--font-family-english-mono)',
        
        // System fonts
        'system-primary': 'var(--font-family-system-primary)',
        'system-mono': 'var(--font-family-system-mono)',
      },
      
      fontSize: {
        // Mobile font sizes
        'mobile-xs': 'var(--font-size-mobile-xs)',
        'mobile-sm': 'var(--font-size-mobile-sm)',
        'mobile-base': 'var(--font-size-mobile-base)',
        'mobile-lg': 'var(--font-size-mobile-lg)',
        'mobile-xl': 'var(--font-size-mobile-xl)',
        'mobile-2xl': 'var(--font-size-mobile-2xl)',
        'mobile-3xl': 'var(--font-size-mobile-3xl)',
        'mobile-4xl': 'var(--font-size-mobile-4xl)',
        'mobile-5xl': 'var(--font-size-mobile-5xl)',
        'mobile-6xl': 'var(--font-size-mobile-6xl)',
        
        // Desktop font sizes
        'desktop-xs': 'var(--font-size-desktop-xs)',
        'desktop-sm': 'var(--font-size-desktop-sm)',
        'desktop-base': 'var(--font-size-desktop-base)',
        'desktop-lg': 'var(--font-size-desktop-lg)',
        'desktop-xl': 'var(--font-size-desktop-xl)',
        'desktop-2xl': 'var(--font-size-desktop-2xl)',
        'desktop-3xl': 'var(--font-size-desktop-3xl)',
        'desktop-4xl': 'var(--font-size-desktop-4xl)',
        'desktop-5xl': 'var(--font-size-desktop-5xl)',
        'desktop-6xl': 'var(--font-size-desktop-6xl)',
        'desktop-7xl': 'var(--font-size-desktop-7xl)',
        'desktop-8xl': 'var(--font-size-desktop-8xl)',
        'desktop-9xl': 'var(--font-size-desktop-9xl)',
      },
      
      lineHeight: {
        'none': 'var(--line-height-none)',
        'tight': 'var(--line-height-tight)',
        'snug': 'var(--line-height-snug)',
        'normal': 'var(--line-height-normal)',
        'relaxed': 'var(--line-height-relaxed)',
        'loose': 'var(--line-height-loose)',
      },
      
      fontWeight: {
        'thin': 'var(--font-weight-thin)',
        'extralight': 'var(--font-weight-extralight)',
        'light': 'var(--font-weight-light)',
        'normal': 'var(--font-weight-normal)',
        'medium': 'var(--font-weight-medium)',
        'semibold': 'var(--font-weight-semibold)',
        'bold': 'var(--font-weight-bold)',
        'extrabold': 'var(--font-weight-extrabold)',
        'black': 'var(--font-weight-black)',
      },
      
      letterSpacing: {
        'tighter': 'var(--letter-spacing-tighter)',
        'tight': 'var(--letter-spacing-tight)',
        'normal': 'var(--letter-spacing-normal)',
        'wide': 'var(--letter-spacing-wide)',
        'wider': 'var(--letter-spacing-wider)',
        'widest': 'var(--letter-spacing-widest)',
      },
    },
  },
  plugins: [],
};
export default config;
