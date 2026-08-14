export const colors = {
  primary: "#16a34a",
  primaryDark: "#15803d",
  primaryLight: "#22c55e",

  secondary: "#0f766e",

  accent: "#f59e0b",

  success: "#22c55e",
  warning: "#facc15",
  danger: "#ef4444",
  info: "#3b82f6",

  background: "#0f172a",
  surface: "#1e293b",
  surfaceLight: "#334155",

  text: "#f8fafc",
  textSecondary: "#cbd5e1",
  textMuted: "#94a3b8",

  border: "#334155",

  white: "#ffffff",
  black: "#000000",
} as const;

export type Colors = typeof colors;