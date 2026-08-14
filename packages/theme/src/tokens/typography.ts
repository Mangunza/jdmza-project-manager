export const typography = {
  fontFamily: {
    primary: "Inter, Segoe UI, Roboto, sans-serif",
    mono: "JetBrains Mono, monospace",
  },

  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    display: 32,
  },

  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
} as const;

export type Typography = typeof typography;