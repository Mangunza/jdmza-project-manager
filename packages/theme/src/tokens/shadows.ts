export const shadows = {
  sm: "0 1px 2px rgba(0,0,0,.15)",

  md: "0 6px 18px rgba(0,0,0,.25)",

  lg: "0 12px 30px rgba(0,0,0,.35)",

  xl: "0 20px 40px rgba(0,0,0,.45)",
} as const;

export type Shadows = typeof shadows;