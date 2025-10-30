/**
 * Shadow Constants
 * Centralized shadow styles for consistent elevation
 */

import {ViewStyle} from 'react-native';

export const SHADOWS = {
  none: {
    elevation: 0,
    shadowColor: 'transparent',
    shadowOpacity: 0,
    shadowOffset: {width: 0, height: 0},
    shadowRadius: 0,
  },

  small: {
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: {width: 0, height: 1},
    shadowRadius: 4,
  },

  medium: {
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 8,
  },

  large: {
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 4},
    shadowRadius: 12,
  },

  xlarge: {
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: {width: 0, height: 8},
    shadowRadius: 16,
  },

  button: {
    elevation: 2,
    shadowColor: '#0b63ff',
    shadowOpacity: 0.3,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 4,
  },
} as const satisfies Record<string, ViewStyle>;

export type ShadowKey = keyof typeof SHADOWS;
