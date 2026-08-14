export const animations = {
  fast: 150,

  normal: 300,

  slow: 500,

  easing: {
    standard: "ease",
    in: "ease-in",
    out: "ease-out",
    inOut: "ease-in-out",
  },
} as const;

export type Animations = typeof animations;