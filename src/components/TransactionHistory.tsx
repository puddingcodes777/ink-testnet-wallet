import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Linking,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import MaterialDesignIcon from '@react-native-vector-icons/material-design-icons';
import {usePublicClient} from 'wagmi';
import {formatUnits} from 'viem';
import {formatAddress, formatRelativeTime} from '../utils';
import type {Transaction} from '../types';
import {TransactionHistoryStyles as styles} from '../styles';

interface TransactionHistoryProps {
  address?: string;
  onRefresh?: () => void;
}

export default function TransactionHistory({
  address,
  onRefresh,
}: TransactionHistoryProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const publicClient = usePublicClient();

  useEffect(() => {
    if (address && publicClient) {
      loadTransactions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [address, publicClient]);

  const loadTransactions = async () => {
    if (!address || !publicClient) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setErrorMsg(null);

      // Try Explorer API first (Blockscout API - fastest and most complete)
      console.log('Attempting to fetch from Explorer API...');
      const apiTxs = await fetchFromExplorerAPI(address);

      if (apiTxs.length > 0) {
        console.log(
          `✅ Loaded ${apiTxs.length} transactions from Explorer API`,
        );
        setTransactions(apiTxs);
        return;
      }

      // Fallback to RPC if API fails
      console.log('Explorer API returned no data, using RPC fallback...');
      const rpcTxs = await fetchFromRPC(address, publicClient);
      setTransactions(rpcTxs);
    } catch (err: any) {
      console.error('Failed to load transactions:', err);
      setErrorMsg(err.message || 'Failed to load transactions');
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  // Method 1: Fetch from Blockscout Explorer API (Fastest)
  const fetchFromExplorerAPI = async (addr: string): Promise<Transaction[]> => {
    try {
      // Ink Testnet uses Blockscout - API v2 endpoint
      const apiUrl = `https://explorer-sepolia.inkonchain.com/api/v2/addresses/${addr}/transactions`;

      console.log('Fetching from:', apiUrl);

      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        console.warn(`API returned status ${response.status}`);
        return [];
      }

      const data = await response.json();

      if (!data.items || !Array.isArray(data.items)) {
        console.warn('API returned unexpected format:', data);
        return [];
      }

      console.log(`API returned ${data.items.length} transactions`);

      const txList: Transaction[] = data.items
        .filter((tx: any) => {
          // Filter out zero-value transactions
          return tx.value && tx.value !== '0';
        })
        .map((tx: any) => {
          const isSend = tx.from?.hash?.toLowerCase() === addr.toLowerCase();
          const valueStr = tx.value || '0';

          // Convert value to ETH
          let amount = '0';
          try {
            const valueBigInt = BigInt(valueStr);
            amount = formatUnits(valueBigInt, 18);
          } catch (e) {
            console.warn('Failed to parse value:', valueStr);
          }

          return {
            hash: tx.hash,
            type: isSend ? ('send' as const) : ('receive' as const),
            amount: parseFloat(amount).toFixed(6),
            to: tx.to?.hash,
            from: tx.from?.hash,
            timestamp: new Date(tx.timestamp).getTime(),
            status:
              tx.status === 'ok' ? ('confirmed' as const) : ('failed' as const),
            blockNumber: tx.block?.toString(),
            gasUsed: tx.gas_used?.toString(),
          };
        });

      // Sort by timestamp descending
      txList.sort((a, b) => b.timestamp - a.timestamp);

      return txList;
    } catch (error: any) {
      console.warn('Explorer API error:', error.message);
      return [];
    }
  };

  // Method 2: Fetch from RPC (Fallback - slower but works when API is down)
  const fetchFromRPC = async (
    addr: string,
    client: any,
  ): Promise<Transaction[]> => {
    console.log('Fetching transactions via RPC...');

    const currentBlock = await client.getBlockNumber();
    const maxBlocksToFetch = 50; // Fetch last 50 blocks
    const txList: Transaction[] = [];

    const blockPromises: Promise<any>[] = [];

    for (let i = 0n; i < BigInt(maxBlocksToFetch); i++) {
      const blockNum = currentBlock - i;
      if (blockNum < 0n) {
        break;
      }

      blockPromises.push(
        client
          .getBlock({
            blockNumber: blockNum,
            includeTransactions: true,
          })
          .catch((err: any) => {
            console.warn(`Failed to fetch block ${blockNum}:`, err.message);
            return null;
          }),
      );
    }

    const blocks = await Promise.all(blockPromises);

    for (const block of blocks) {
      if (!block || !block.transactions) {
        continue;
      }

      for (const tx of block.transactions) {
        if (
          typeof tx === 'object' &&
          tx.from &&
          tx.to &&
          (tx.from.toLowerCase() === addr.toLowerCase() ||
            tx.to?.toLowerCase() === addr.toLowerCase())
        ) {
          const isSend = tx.from.toLowerCase() === addr.toLowerCase();
          const amount = formatUnits(tx.value || 0n, 18);

          if (parseFloat(amount) === 0) {
            continue;
          }

          let status: 'pending' | 'confirmed' | 'failed' = 'confirmed';
          let gasUsed: string | undefined;

          try {
            const receipt = await client.getTransactionReceipt({
              hash: tx.hash,
            });
            status = receipt?.status === 'success' ? 'confirmed' : 'failed';
            gasUsed = receipt?.gasUsed?.toString();
          } catch (error) {
            // Ignore receipt errors
          }

          txList.push({
            hash: tx.hash,
            type: isSend ? 'send' : 'receive',
            amount: parseFloat(amount).toFixed(6),
            to: tx.to || undefined,
            from: tx.from,
            timestamp: Number(block.timestamp) * 1000,
            status,
            blockNumber: block.number?.toString(),
            gasUsed,
          });
        }
      }
    }

    txList.sort((a, b) => b.timestamp - a.timestamp);
    console.log(`Found ${txList.length} transactions via RPC`);

    return txList;
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadTransactions();
    onRefresh?.();
    setRefreshing(false);
  };

  const openExplorer = (hash: string) => {
    const url = `https://explorer-sepolia.inkonchain.com/tx/${hash}`;
    Linking.openURL(url).catch((err: any) =>
      console.error('Failed to open explorer:', err),
    );
  };

  const renderTransaction = ({item}: {item: Transaction}) => {
    const isSend =
      item.type === 'send' ||
      item.from?.toLowerCase() === address?.toLowerCase();

    return (
      <Pressable style={styles.txItem} onPress={() => openExplorer(item.hash)}>
        <View style={styles.txLeft}>
          <View
            style={[
              styles.txIcon,
              isSend ? styles.txIconSend : styles.txIconReceive,
            ]}>
            <MaterialDesignIcon
              name={isSend ? 'arrow-up' : 'arrow-down'}
              size={20}
              color={isSend ? '#ff3b30' : '#34c759'}
            />
          </View>
          <View style={styles.txInfo}>
            <View style={styles.txTopRow}>
              <Text style={styles.txType}>{isSend ? 'Sent' : 'Received'}</Text>
              {item.status === 'pending' && (
                <View style={styles.pendingBadge}>
                  <Text style={styles.pendingText}>Pending</Text>
                </View>
              )}
              {item.status === 'failed' && (
                <View style={styles.failedBadge}>
                  <Text style={styles.failedText}>Failed</Text>
                </View>
              )}
            </View>
            <Text style={styles.txAddress}>
              {isSend
                ? `To: ${formatAddress(item.to)}`
                : `From: ${formatAddress(item.from)}`}
            </Text>
            <Text style={styles.txDate}>
              {formatRelativeTime(item.timestamp)}
            </Text>
          </View>
        </View>
        <View style={styles.txRight}>
          <Text
            style={[
              styles.txAmount,
              isSend ? styles.txAmountSend : styles.txAmountReceive,
            ]}>
            {isSend ? '-' : '+'}
            {item.amount} ETH
          </Text>
          <MaterialDesignIcon name="open-in-new" size={16} color="#999" />
        </View>
      </Pressable>
    );
  };

  if (loading && transactions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Transaction History</Text>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0b63ff" />
          <Text style={styles.loadingText}>
            Fetching transaction history...
          </Text>
          <Text style={styles.loadingSubtext}>This may take a moment</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialDesignIcon
            name="history"
            size={24}
            color="#0b63ff"
            fallback="📜"
          />
          <Text style={styles.title}>Recent Activity</Text>
        </View>
        <Pressable
          onPress={handleRefresh}
          disabled={refreshing}
          style={styles.refreshButton}>
          <MaterialDesignIcon
            name="refresh"
            size={22}
            color={refreshing ? '#999' : '#0b63ff'}
            fallback="↻"
          />
        </Pressable>
      </View>

      {errorMsg ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <MaterialDesignIcon
              name="alert-circle-outline"
              size={64}
              color="#ff3b30"
              fallback="⚠️"
            />
          </View>
          <Text style={styles.emptyTitle}>Failed to Load</Text>
          <Text style={styles.emptyText}>{errorMsg}</Text>
          <Pressable style={styles.retryButton} onPress={loadTransactions}>
            <MaterialDesignIcon
              name="refresh"
              size={18}
              color="#fff"
              fallback="↻"
            />
            <Text style={styles.retryButtonText}>Try Again</Text>
          </Pressable>
        </View>
      ) : transactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <MaterialDesignIcon
              name="receipt-text-outline"
              size={64}
              color="#ccc"
              fallback="📝"
            />
          </View>
          <Text style={styles.emptyTitle}>No Transactions Yet</Text>
          <Text style={styles.emptyText}>
            Your transaction history will appear here.{'\n'}
            Start by sending or receiving ETH!
          </Text>
        </View>
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={(item: Transaction) => item.hash}
          renderItem={renderTransaction}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={['#0b63ff']}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
