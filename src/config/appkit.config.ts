/**
 * AppKit Configuration
 * Centralized configuration for WalletConnect/AppKit integration
 */

import {APP_CONFIG} from '../constants';

// Get your projectId at https://cloud.reown.com
// This is a public identifier for your app
export const APPKIT_CONFIG = {
  // Replace with your own projectId from https://cloud.reown.com
  projectId: '3fbb6bba6f1de962d911bb5b5c9dba88',

  metadata: {
    name: APP_CONFIG.name,
    description: APP_CONFIG.description,
    url: 'https://inkonchain.com',
    icons: [
      'https://avatars.githubusercontent.com/u/179229932',
      'https://raw.githubusercontent.com/superdev947/ink-testnet-wallet/main/assets/icon.png',
    ],
    redirect: {
      // Native deep link scheme - should match your app's URL scheme
      native: 'inktestnetwallet://',
      // Universal link for web fallback
      universal: 'https://inkonchain.com/app',
      // Enable link mode for improved UX
      linkMode: true,
    },
  },

  // Additional AppKit options
  options: {
    enableAnalytics: true,
    themeMode: 'light' as 'light' | 'dark',
  },
};

// Validate projectId
if (!APPKIT_CONFIG.projectId || APPKIT_CONFIG.projectId.length < 32) {
  console.warn(
    '⚠️ Please set a valid WalletConnect projectId in src/config/appkit.config.ts\n' +
      'Get your projectId at: https://cloud.reown.com',
  );
}
