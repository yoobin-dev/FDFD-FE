export const COLORS = {
  primary: '#5b5bd6',
  primaryLight: '#eef0ff',
  primaryMid: '#c7c2f8',
  purple2: '#a78bfa',
  purple3: '#c4b5fd',
  text: '#2d2b5e',
  textMuted: '#9b97c5',
  textLight: '#bbbbbb',
  border: '#e8e5ff',
  borderLight: '#eef0f8',
  bg: '#f0f4ff',
  bgCard: '#f8f7ff',
  white: '#ffffff',
} as const;

export type ColorKey = keyof typeof COLORS;
