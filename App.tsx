import '@walletconnect/react-native-compat';
import React, {useMemo} from 'react';
import {WagmiProvider} from 'wagmi';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {
  AppKit,
  createAppKit,
  defaultWagmiConfig,
} from '@reown/appkit-wagmi-react-native';
import Main from './src/main';
import {inkTestnet} from './src/chains/inkTestnet';
import {APPKIT_CONFIG} from './src/config/appkit.config';
import ErrorBoundary from './src/components/ErrorBoundary';

// 1. Setup chains
const chains = [inkTestnet] as const;

// 2. Configure Wagmi with AppKit settings
const wagmiConfig = defaultWagmiConfig({
  chains,
  projectId: APPKIT_CONFIG.projectId,
  metadata: APPKIT_CONFIG.metadata,
});

// 3. Initialize AppKit modal
createAppKit({
  projectId: APPKIT_CONFIG.projectId,
  metadata: APPKIT_CONFIG.metadata,
  wagmiConfig,
  defaultChain: inkTestnet,
  enableAnalytics: APPKIT_CONFIG.options.enableAnalytics,
  themeMode: APPKIT_CONFIG.options.themeMode,
});

export default function App() {
  // 0. Setup queryClient with default options
  const queryClient = useMemo(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 2,
            staleTime: 5 * 60 * 1000, // 5 minutes
            gcTime: 10 * 60 * 1000, // 10 minutes
            refetchOnWindowFocus: false,
          },
        },
      }),
    [],
  );

  return (
    <ErrorBoundary>
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          <Main />
          <AppKit />
        </QueryClientProvider>
      </WagmiProvider>
    </ErrorBoundary>
  );
}
