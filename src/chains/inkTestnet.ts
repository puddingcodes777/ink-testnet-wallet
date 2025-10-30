import {Chain} from 'viem';

export const inkTestnet: Chain = {
  id: 763373,
  name: 'Ink Sepolia Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc-gel-sepolia.inkonchain.com'],
    },
    public: {
      http: ['https://rpc-gel-sepolia.inkonchain.com'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Ink Testnet Explorer',
      url: 'https://explorer-sepolia.inkonchain.com',
    },
  },
  testnet: true,
};
