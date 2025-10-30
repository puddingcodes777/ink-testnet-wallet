import React, {useEffect, useState} from 'react';
import {View, Text, Pressable, ActivityIndicator} from 'react-native';
import {useAccount, useDisconnect, useEnsName, usePublicClient} from 'wagmi';
import {formatUnits} from 'viem';
import MaterialDesignIcon from '@react-native-vector-icons/material-design-icons';
import ReceiveModal from '../components/ReceiveModal';
import SendModal from '../components/SendModal';
import TransactionHistory from '../components/TransactionHistory';
import {ERC20_TOKEN_ADDRESS} from '../constants';
import {copyAddress, formatNumber} from '../utils';
import {AccountScreenStyles as styles} from '../styles';

// ERC-20 token address on Ink Testnet
const ERC20_ADDR = ERC20_TOKEN_ADDRESS.toLowerCase();

export default function Account({
  onSwitchToSettings,
}: {
  onSwitchToSettings?: () => void;
}) {
  const {address, isConnected} = useAccount();
  const {data: ens} = useEnsName({address});
  const disconnect = useDisconnect();
  const publicClient = usePublicClient();

  const [ethBalance, setEthBalance] = useState<string | null>(null);
  const [tokenBalance, setTokenBalance] = useState<string | null>(null);
  const [tokenSymbol, setTokenSymbol] = useState<string>('TOKEN');
  const [loading, setLoading] = useState(false);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [showSendModal, setShowSendModal] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadBalances() {
      try {
        if (!publicClient) {
          return;
        }

        setLoading(true);

        // prefer the connected address, otherwise fall back to a test address
        const addr = address as `0x${string}`;

        const balance = await publicClient.getBalance({address: addr});
        if (!mounted) {
          return;
        }

        const ethStr = formatUnits(balance, 18);
        const ethFormatted = formatNumber(ethStr, 6);
        setEthBalance(ethFormatted);

        // ERC-20 balanceOf
        const data = await publicClient.readContract({
          address: ERC20_ADDR as `0x${string}`,
          abi: [
            {
              name: 'balanceOf',
              type: 'function',
              stateMutability: 'view',
              inputs: [{name: 'owner', type: 'address'}],
              outputs: [{name: '', type: 'uint256'}],
            },
          ],
          functionName: 'balanceOf',
          args: [addr],
        });

        const decimals = await publicClient.readContract({
          address: ERC20_ADDR as `0x${string}`,
          abi: [
            {
              name: 'decimals',
              type: 'function',
              stateMutability: 'view',
              inputs: [],
              outputs: [{name: '', type: 'uint8'}],
            },
          ],
          functionName: 'decimals',
          args: [],
        });

        // Try to get token symbol
        try {
          const symbol = await publicClient.readContract({
            address: ERC20_ADDR as `0x${string}`,
            abi: [
              {
                name: 'symbol',
                type: 'function',
                stateMutability: 'view',
                inputs: [],
                outputs: [{name: '', type: 'string'}],
              },
            ],
            functionName: 'symbol',
            args: [],
          });
          if (mounted) {
            setTokenSymbol(String(symbol));
          }
        } catch (e) {
          console.warn('Could not fetch token symbol', e);
        }

        if (!mounted) {
          return;
        }
        const tokenRaw = formatUnits(data as bigint, Number(decimals));
        const tokenFormatted = formatNumber(tokenRaw, 6);
        setTokenBalance(tokenFormatted);
      } catch (e) {
        // keep non-throwing
        console.warn('balance error', e);
      } finally {
        setLoading(false);
      }
    }

    if (isConnected) {
      loadBalances();
    } else {
      setEthBalance(null);
      setTokenBalance(null);
    }

    return () => {
      mounted = false;
    };
  }, [isConnected, address, publicClient]);

  const handleTransactionSuccess = () => {
    // Reload balances after successful transaction
    setLoading(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wallet</Text>

      <View style={styles.headerCard}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <MaterialDesignIcon
              name="wallet"
              size={28}
              color="#0b63ff"
              fallback="💼"
            />
          </View>
          <View style={styles.headerLeftText}>
            <Text style={styles.headerLabel}>Total Balance</Text>
            <Text style={styles.headerBalance}>
              {loading && ethBalance === null ? (
                <ActivityIndicator color="#0b63ff" />
              ) : (
                `${ethBalance ?? '—'} ETH`
              )}
            </Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            style={[styles.smallBtn, styles.smallBtnMargin]}
            onPress={() => setShowReceiveModal(true)}>
            <MaterialDesignIcon
              name="download"
              size={16}
              color="#fff"
              fallback="↓"
            />
            <Text style={[styles.smallBtnText, styles.iconLabel]}>Receive</Text>
          </Pressable>
          <Pressable
            style={styles.smallBtn}
            onPress={() => setShowSendModal(true)}>
            <MaterialDesignIcon
              name="upload"
              size={16}
              color="#fff"
              fallback="↑"
            />
            <Text style={[styles.smallBtnText, styles.iconLabel]}>Send</Text>
          </Pressable>
        </View>
      </View>

      {!isConnected ? (
        <View style={styles.center}>
          <Text style={styles.info}>Not connected</Text>
          <Pressable
            style={styles.button}
            onPress={() => onSwitchToSettings && onSwitchToSettings()}>
            <Text style={styles.buttonText}>Go to Settings to Connect</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.infoBox}>
          <Text style={styles.label}>Address</Text>
          <Pressable onPress={() => copyAddress(String(address))}>
            <Text style={[styles.value, styles.address]} numberOfLines={1}>
              {ens ?? address}
            </Text>
          </Pressable>

          <Text style={styles.label}>ETH Balance</Text>
          <Text style={styles.value}>
            {loading && ethBalance === null ? 'Loading…' : ethBalance ?? '—'}
          </Text>

          <Text style={styles.label}>Token Balance ({tokenSymbol})</Text>
          <Text style={styles.value}>
            {loading && tokenBalance === null
              ? 'Loading…'
              : tokenBalance !== null
              ? `${tokenBalance} ${tokenSymbol}`
              : '—'}
          </Text>
          <Text style={[styles.label, styles.tokenAddress]}>
            Token Contract: {ERC20_ADDR}
          </Text>

          <Pressable
            style={[styles.button, styles.buttonMarginTop]}
            onPress={() => disconnect.disconnect?.()}>
            <Text style={styles.buttonText}>Disconnect</Text>
          </Pressable>
        </View>
      )}

      {/* Transaction History */}
      {isConnected && address && (
        <View style={styles.historySection}>
          <TransactionHistory
            address={String(address)}
            onRefresh={handleTransactionSuccess}
          />
        </View>
      )}

      {/* Modals */}
      {address && (
        <>
          <ReceiveModal
            visible={showReceiveModal}
            onClose={() => setShowReceiveModal(false)}
            address={String(address)}
          />
          <SendModal
            visible={showSendModal}
            onClose={() => setShowSendModal(false)}
            maxBalance={ethBalance ?? '0'}
            onSuccess={handleTransactionSuccess}
          />
        </>
      )}
    </View>
  );
}
