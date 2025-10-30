/**
 * Typography Constants
 * Centralized typography scale for consistent text styling
 */

import {TextStyle} from 'react-native';

export const FONT_WEIGHTS = {
  regular: '400' as TextStyle['fontWeight'],
  medium: '500' as TextStyle['fontWeight'],
  semibold: '600' as TextStyle['fontWeight'],
  bold: '700' as TextStyle['fontWeight'],
} as const;

export const TYPOGRAPHY = {
  // Display
  display: {
    fontSize: 32,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: 40,
  },

  // Large Title
  largeTitle: {
    fontSize: 28,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: 34,
  },

  // Titles
  title1: {
    fontSize: 24,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: 30,
  },
  title2: {
    fontSize: 20,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: 26,
  },
  title3: {
    fontSize: 18,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: 24,
  },

  // Headings
  heading: {
    fontSize: 16,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: 22,
  },

  // Body
  body: {
    fontSize: 16,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: 22,
  },
  bodyBold: {
    fontSize: 16,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: 22,
  },

  // Subtext
  subtext: {
    fontSize: 14,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: 20,
  },
  subtextBold: {
    fontSize: 14,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: 20,
  },

  // Caption
  caption: {
    fontSize: 12,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: 16,
  },
  captionBold: {
    fontSize: 12,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: 16,
  },

  // Small
  small: {
    fontSize: 11,
    fontWeight: FONT_WEIGHTS.medium,
    lineHeight: 14,
  },
} as const;

export type TypographyKey = keyof typeof TYPOGRAPHY;
