/**
 * Constants Index
 * Central export point for all constants
 */

export * from './colors';
export * from './typography';
export * from './spacing';
export * from './shadows';

// App Constants
export const APP_CONFIG = {
  name: 'Ink Testnet Wallet',
  version: '1.0.0',
  description: 'React Native app with Ink Testnet integration',
} as const;

// Network Constants
export const NETWORK_CONFIG = {
  chainId: 763373,
  name: 'Ink Testnet',
  rpcUrl: 'https://rpc-gel-sepolia.inkonchain.com',
  explorerUrl: 'https://explorer-sepolia.inkonchain.com',
  symbol: 'ETH',
  decimals: 18,
} as const;

// ERC-20 Token Address
export const ERC20_TOKEN_ADDRESS = '0x5F65358d61A9a281ea3BB930d05889ACa21E3f4f';

// Animation Constants
export const ANIMATION = {
  duration: {
    fast: 150,
    normal: 200,
    slow: 300,
  },
  spring: {
    friction: 3,
    tension: 40,
  },
} as const;

// WebSocket Config
export const WEBSOCKET_CONFIG = {
  url: 'wss://echo.websocket.org',
  reconnectDelay: 3000,
  maxRetries: 5,
} as const;
