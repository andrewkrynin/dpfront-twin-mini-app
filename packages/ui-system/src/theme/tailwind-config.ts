import type { Config } from 'tailwindcss';

export const tailwindConfig: Partial<Config> = {
  darkMode: 'class' as const,
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        chart: {
          '1': 'var(--chart-1)',
          '2': 'var(--chart-2)',
          '3': 'var(--chart-3)',
          '4': 'var(--chart-4)',
          '5': 'var(--chart-5)',
        },
        sidebar: {
          DEFAULT: 'var(--sidebar)',
          foreground: 'var(--sidebar-foreground)',
          primary: 'var(--sidebar-primary)',
          'primary-foreground': 'var(--sidebar-primary-foreground)',
          accent: 'var(--sidebar-accent)',
          'accent-foreground': 'var(--sidebar-accent-foreground)',
          border: 'var(--sidebar-border)',
          ring: 'var(--sidebar-ring)',
        },
      },

      // Typography - Font Sizes (используем text-*)
      fontSize: {
        xs: 'var(--font-xs)', // 12px
        sm: 'var(--font-sm)', // 14px
        base: 'var(--font-base)', // 16px
        lg: 'var(--font-lg)', // 18px
        xl: 'var(--font-xl)', // 20px
        '2xl': 'var(--font-2xl)', // 24px
        '3xl': 'var(--font-3xl)', // 30px
        '4xl': 'var(--font-4xl)', // 36px
        '5xl': 'var(--font-5xl)', // 48px
        '6xl': 'var(--font-6xl)', // 60px
        '7xl': 'var(--font-7xl)', // 72px
      },

      // Typography - Font Weights (используем font-*)
      fontWeight: {
        light: 'var(--font-light)', // 300
        normal: 'var(--font-normal)', // 400
        medium: 'var(--font-medium)', // 500
        semibold: 'var(--font-semibold)', // 600
        bold: 'var(--font-bold)', // 700
      },

      // Typography - Font Families (используем font-*)
      fontFamily: {
        sans: 'var(--font-sans)',
        mono: 'var(--font-mono)',
        serif: 'var(--font-serif)',
      },

      // Typography - Line Heights (используем leading-*)
      lineHeight: {
        none: 'var(--leading-none)', // 1
        tight: 'var(--leading-tight)', // 1.25
        snug: 'var(--leading-snug)', // 1.375
        normal: 'var(--leading-normal)', // 1.5
        relaxed: 'var(--leading-relaxed)', // 1.625
        loose: 'var(--leading-loose)', // 2
      },

      // Typography - Letter Spacing (используем tracking-*)
      letterSpacing: {
        tighter: 'var(--tracking-tighter)', // -0.05em
        tight: 'var(--tracking-tight)', // -0.025em
        normal: 'var(--tracking-normal)', // 0em
        wide: 'var(--tracking-wide)', // 0.025em
        wider: 'var(--tracking-wider)', // 0.05em
        widest: 'var(--tracking-widest)', // 0.1em
      },

      // Border Radius (используем rounded-*)
      borderRadius: {
        none: 'var(--radius-none)', // 0
        sm: 'var(--radius-sm)', // 2px
        DEFAULT: 'var(--radius-base)', // 4px
        md: 'var(--radius-md)', // 6px
        lg: 'var(--radius-lg)', // 8px
        xl: 'var(--radius-xl)', // 12px
        '2xl': 'var(--radius-2xl)', // 16px
        '3xl': 'var(--radius-3xl)', // 24px
        xxl: 'var(--radius-xxl)', // custom large radius
        full: 'var(--radius-full)', // 9999px
      },

      // Shadows (используем shadow-*)
      boxShadow: {
        '2xs': 'var(--shadow-2xs)',
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
      },

      // Spacing (можно использовать кастомные значения через var)
      spacing: {
        unit: 'var(--spacing)', // 0.25rem base unit
      },
    },
  },
};

export default tailwindConfig;
