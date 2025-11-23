# @dpfront/ui-system

Modern UI system with OKLCH colors, design tokens, and shadcn/ui components.

## Features

- 🎨 **OKLCH Colors** - Perceptually uniform color system with wider gamut
- 🎯 **Design Tokens** - Single source of truth (colors, typography, spacing, radius)
- 🌓 **Dark Mode** - Built-in with next-themes
- ⚛️ **shadcn/ui** - Copy-paste React components
- 🌊 **Tailwind CSS** - Automatic config generation from tokens
- 📦 **Type-Safe** - Full TypeScript support

## Installation

```bash
pnpm add @dpfront/ui-system next-themes
```

## Usage

### Setup

```tsx
// app/layout.tsx
import { ThemeProvider } from '@dpfront/ui-system/theme';
import '@dpfront/ui-system/styles';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### Tailwind Config

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss';
import { tailwindConfig } from '@dpfront/ui-system/theme';

export default {
  ...tailwindConfig,
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
} satisfies Config;
```

### Using Components

```tsx
import { Button, Dialog, Input } from '@dpfront/ui-system/components';

function MyComponent() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent>
        <Input placeholder="Enter text" />
      </DialogContent>
    </Dialog>
  );
}
```

### Using Design Tokens

```tsx
import { semanticColors, spacing, fontSizes } from '@dpfront/ui-system/tokens';

// Access semantic colors for current theme
const styles = {
  color: semanticColors.light.primary,  // Use in light theme
  padding: spacing[4],                   // 1rem (16px)
  fontSize: fontSizes.lg,                // 1.125rem (18px)
};

// Or use CSS variables in Tailwind
<div className="bg-primary text-primary-foreground p-4" />
```

## Architecture

```
packages/ui-system/
├── src/
│   ├── tokens/          # Design tokens
│   │   ├── colors/      # OKLCH color system
│   │   ├── typography/  # Font tokens
│   │   ├── spacing/     # Spacing scale
│   │   └── radius/      # Border radius
│   ├── theme/           # Theme system
│   │   ├── provider.tsx # ThemeProvider
│   │   └── tailwind-config.ts
│   ├── components/      # shadcn/ui components (20 components)
│   └── styles/          # Global CSS with variables
```

## Design Tokens

### Colors (OKLCH)
- Primary: oklch(L C 287) - Purple scale
- Accent: oklch(L C 302) - Accent scale
- Neutral: oklch(L 0 0) - Grayscale
- Semantic: success, warning, error, info

### Typography
- Families: Space Grotesk, Space Mono
- Sizes: xs (12px) → 7xl (72px)
- Weights: 300-800
- Presets: display, heading, body scales

### Spacing
- Base: 4px unit
- Scale: 0-96 (0px-384px)
- Semantic: component-*, layout-*, section-*

### Radius
- Scale: xs (4px) → 3xl (32px)
- Presets: button, input, card, modal
