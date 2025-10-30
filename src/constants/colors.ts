/**
 * Color Constants
 * Centralized color palette for consistent theming across the app
 */

export const COLORS = {
  // Primary Colors
  primary: '#0b63ff',
  primaryLight: '#eef4ff',
  primaryDark: '#0952cc',
  primaryTransparent: 'rgba(11, 99, 255, 0.08)',

  // Status Colors
  success: '#34c759',
  successLight: '#e8f7ed',
  successDark: '#2aa64a',

  error: '#ff3b30',
  errorLight: '#ffebeb',
  errorDark: '#e02e24',

  warning: '#ff9500',
  warningLight: '#fff8e5',
  warningDark: '#e68600',

  info: '#007aff',
  infoLight: '#e5f2ff',
  infoDark: '#0066d6',

  // Neutral Colors
  background: '#f5f5f5',
  surface: '#ffffff',
  surfaceDark: '#fafafa',

  border: '#e0e0e0',
  borderLight: '#f0f0f0',
  divider: '#f0f0f0',

  // Text Colors
  textPrimary: '#000000',
  textSecondary: '#666666',
  textTertiary: '#999999',
  textDisabled: '#bbbbbb',
  textOnPrimary: '#ffffff',
  textOnSurface: '#111111',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',

  // Transparent
  transparent: 'transparent',
} as const;

export type ColorKey = keyof typeof COLORS;
