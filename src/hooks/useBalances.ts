/**
 * useBalances Hook
 * Custom hook for fetching and managing wallet balances
 */

import {useState, useEffect, useCallback} from 'react';
import {usePublicClient} from 'wagmi';
import {formatUnits} from 'viem';
import {ERC20_TOKEN_ADDRESS} from '../constants';

interface UseBalancesOptions {
  address?: `0x${string}`;
  enabled?: boolean;
}

interface UseBalancesReturn {
  ethBalance: string | null;
  tokenBalance: string | null;
  tokenSymbol: string;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

const ERC20_ABI = [
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{name: 'owner', type: 'address'}],
    outputs: [{name: '', type: 'uint256'}],
  },
  {
    name: 'decimals',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{name: '', type: 'uint8'}],
  },
  {
    name: 'symbol',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{name: '', type: 'string'}],
  },
] as const;

export function useBalances({
  address,
  enabled = true,
}: UseBalancesOptions): UseBalancesReturn {
  const publicClient = usePublicClient();
  const [ethBalance, setEthBalance] = useState<string | null>(null);
  const [tokenBalance, setTokenBalance] = useState<string | null>(null);
  const [tokenSymbol, setTokenSymbol] = useState<string>('TOKEN');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchBalances = useCallback(async () => {
    if (!address || !publicClient || !enabled) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Fetch ETH balance
      const balance = await publicClient.getBalance({address});
      const ethStr = formatUnits(balance, 18);
      const ethNum = Number(ethStr);
      const ethFormatted = Number.isFinite(ethNum)
        ? String(parseFloat(ethNum.toFixed(6)))
        : ethStr;
      setEthBalance(ethFormatted);

      // Fetch ERC-20 balance
      const tokenData = await publicClient.readContract({
        address: ERC20_TOKEN_ADDRESS as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'balanceOf',
        args: [address],
      });

      // Fetch decimals
      const decimals = await publicClient.readContract({
        address: ERC20_TOKEN_ADDRESS as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'decimals',
        args: [],
      });

      // Fetch symbol
      try {
        const symbol = await publicClient.readContract({
          address: ERC20_TOKEN_ADDRESS as `0x${string}`,
          abi: ERC20_ABI,
          functionName: 'symbol',
          args: [],
        });
        setTokenSymbol(String(symbol));
      } catch (e) {
        console.warn('Could not fetch token symbol', e);
      }

      // Format token balance
      const tokenRaw = formatUnits(tokenData as bigint, Number(decimals));
      const tokenNum = Number(tokenRaw);
      const tokenFormatted = Number.isFinite(tokenNum)
        ? String(+tokenNum.toFixed(6))
        : tokenRaw;
      setTokenBalance(tokenFormatted);
    } catch (err) {
      const errorObj =
        err instanceof Error ? err : new Error('Failed to fetch balances');
      setError(errorObj);
      console.error('Balance fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [address, publicClient, enabled]);

  useEffect(() => {
    fetchBalances();
  }, [fetchBalances]);

  return {
    ethBalance,
    tokenBalance,
    tokenSymbol,
    loading,
    error,
    refetch: fetchBalances,
  };
}
