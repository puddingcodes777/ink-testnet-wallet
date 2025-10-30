import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import Modal from 'react-native-modal';
import MaterialDesignIcon from '@react-native-vector-icons/material-design-icons';
import {parseEther, isAddress} from 'viem';
import {useSendTransaction, useWaitForTransactionReceipt} from 'wagmi';
import {inkTestnet} from '../chains/inkTestnet';
import {formatTxHash} from '../utils';
import type {SendModalProps} from '../types';
import {SendModelStyles as styles} from '../styles';

export default function SendModal({
  visible,
  onClose,
  maxBalance,
  onSuccess,
}: SendModalProps) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  // Wagmi hooks for sending transaction
  const {
    data: hash,
    sendTransaction,
    isPending: isSending,
    error: sendError,
  } = useSendTransaction();

  // Wait for transaction confirmation
  const {isLoading: isConfirming, isSuccess: isConfirmed} =
    useWaitForTransactionReceipt({
      hash,
    });

  const sending = isSending || isConfirming;

  // Handle transaction confirmation
  useEffect(() => {
    if (isConfirmed && hash) {
      Alert.alert(
        'Transaction Confirmed!',
        `Transaction hash:\n${formatTxHash(
          hash,
        )}\n\nYour ETH has been sent successfully.`,
        [
          {
            text: 'OK',
            onPress: () => {
              // Reset form
              setRecipient('');
              setAmount('');
              onSuccess?.();
              onClose();
            },
          },
        ],
      );
    }
  }, [isConfirmed, hash, onSuccess, onClose]);

  // Handle send errors
  useEffect(() => {
    if (sendError) {
      Alert.alert(
        'Transaction Failed',
        sendError.message || 'Failed to send transaction',
      );
    }
  }, [sendError]);

  const handleSend = async () => {
    // Validation
    if (!recipient || !amount) {
      Alert.alert('Error', 'Please enter recipient address and amount');
      return;
    }

    if (!isAddress(recipient)) {
      Alert.alert('Error', 'Invalid recipient address');
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    const maxNum = parseFloat(maxBalance);
    if (amountNum > maxNum) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }

    // Confirm transaction
    Alert.alert('Confirm Transaction', `Send ${amount} ETH to\n${recipient}?`, [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Confirm',
        onPress: () => executeSendTransaction(),
      },
    ]);
  };

  const executeSendTransaction = () => {
    try {
      // Convert amount to Wei and send transaction
      const value = parseEther(amount);
      sendTransaction({
        to: recipient as `0x${string}`,
        value,
        chainId: inkTestnet.id, // Ink Testnet chain ID
      });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Transaction failed');
    }
  };

  const handleMaxAmount = () => {
    // Leave some ETH for gas
    const max = parseFloat(maxBalance);
    if (max > 0.001) {
      setAmount((max - 0.001).toFixed(6));
    } else {
      setAmount(maxBalance);
    }
  };

  const handleClose = () => {
    if (!sending) {
      setRecipient('');
      setAmount('');
      onClose();
    }
  };

  return (
    <Modal
      isVisible={visible}
      onBackdropPress={handleClose}
      onBackButtonPress={handleClose}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5}
      style={styles.modal}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Send ETH</Text>
            <Pressable onPress={handleClose} hitSlop={8} disabled={sending}>
              <MaterialDesignIcon name="close" size={24} color="#333" />
            </Pressable>
          </View>

          {/* Balance Info */}
          <View style={styles.balanceInfo}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceAmount}>{maxBalance} ETH</Text>
          </View>

          {/* Recipient Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Recipient Address</Text>
            <TextInput
              style={styles.input}
              value={recipient}
              onChangeText={setRecipient}
              placeholder="0x..."
              placeholderTextColor="#999"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!sending}
            />
          </View>

          {/* Amount Input */}
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Amount</Text>
              <Pressable onPress={handleMaxAmount} disabled={sending}>
                <Text style={styles.maxButton}>MAX</Text>
              </Pressable>
            </View>
            <View style={styles.amountInputContainer}>
              <TextInput
                style={styles.amountInput}
                value={amount}
                onChangeText={setAmount}
                placeholder="0.0"
                placeholderTextColor="#999"
                keyboardType="decimal-pad"
                editable={!sending}
              />
              <Text style={styles.currency}>ETH</Text>
            </View>
          </View>

          {/* Gas Fee Estimate */}
          <View style={styles.feeContainer}>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Estimated Gas Fee</Text>
              <Text style={styles.feeValue}>~0.001 ETH</Text>
            </View>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Total</Text>
              <Text style={styles.feeTotalValue}>
                {amount ? (parseFloat(amount) + 0.001).toFixed(6) : '0.000'} ETH
              </Text>
            </View>
          </View>

          {/* Transaction Status */}
          {isSending && (
            <View style={styles.statusContainer}>
              <ActivityIndicator size="small" color="#0b63ff" />
              <Text style={styles.statusText}>
                Waiting for wallet approval...
              </Text>
            </View>
          )}

          {isConfirming && (
            <View style={styles.statusContainer}>
              <ActivityIndicator size="small" color="#0b63ff" />
              <Text style={styles.statusText}>
                Transaction pending confirmation...
              </Text>
            </View>
          )}

          {hash && !isConfirming && (
            <View style={[styles.statusContainer, styles.statusSuccess]}>
              <MaterialDesignIcon
                name="check-circle"
                size={18}
                color="#34c759"
              />
              <Text style={[styles.statusText, styles.statusTextSuccess]}>
                Transaction hash: {hash.slice(0, 10)}...
              </Text>
            </View>
          )}

          {/* Warning */}
          <View style={styles.warning}>
            <MaterialDesignIcon
              name="alert-circle-outline"
              size={18}
              color="#ff3b30"
            />
            <Text style={styles.warningText}>
              Double-check the recipient address. Transactions cannot be
              reversed.
            </Text>
          </View>

          {/* Send Button */}
          <Pressable
            style={[
              styles.sendButton,
              (!recipient || !amount || sending) && styles.sendButtonDisabled,
            ]}
            onPress={handleSend}
            disabled={!recipient || !amount || sending}>
            {sending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <MaterialDesignIcon name="send" size={20} color="#fff" />
                <Text style={styles.sendButtonText}>Send Transaction</Text>
              </>
            )}
          </Pressable>

          {/* Cancel Button */}
          <Pressable
            style={styles.cancelButton}
            onPress={handleClose}
            disabled={sending}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </Pressable>
        </ScrollView>
      </View>
    </Modal>
  );
}
