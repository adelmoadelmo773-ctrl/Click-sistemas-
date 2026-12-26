/**
 * Palette sampled from the @click_sistemas01 feed: bright cyan headlines on a
 * deep navy, which is how every post in the grid reads. Change `accent` here
 * and all seven reels follow.
 */
export const theme = {
  bg: '#050E24',
  surface: '#0C1A3A',
  border: '#1C325F',
  text: '#FFFFFF',
  muted: '#8AA2C8',
  accent: '#5AC8F5',
  deep: '#1E5BC6',
  // Marks the step where the process breaks; warm, so it reads against cyan.
  warn: '#FF8A5B',
  // Reels cover the lower part of the frame with the caption and buttons.
  padding: '300px 70px 430px',
} as const;
