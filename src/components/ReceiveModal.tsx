import React from 'react';
import {View, Text, Pressable, Share} from 'react-native';
import Modal from 'react-native-modal';
import MaterialDesignIcon from '@react-native-vector-icons/material-design-icons';
import QRCode from 'react-native-qrcode-svg';
import {copyAddress} from '../utils';
import type {ReceiveModalProps} from '../types';
import {ReceiveModelStyles as styles} from '../styles';

export default function ReceiveModal({
  visible,
  onClose,
  address,
}: ReceiveModalProps) {
  const handleCopy = () => {
    copyAddress(address);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `My wallet address:\n${address}`,
        title: 'Share Address',
      });
    } catch (e) {
      console.warn('Share failed', e);
    }
  };

  return (
    <Modal
      isVisible={visible}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5}
      style={styles.modal}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Receive</Text>
          <Pressable onPress={onClose} hitSlop={8}>
            <MaterialDesignIcon name="close" size={24} color="#333" />
          </Pressable>
        </View>

        {/* QR Code */}
        <View style={styles.qrContainer}>
          <View style={styles.qrWrapper}>
            <QRCode value={address} size={200} />
          </View>
          <Text style={styles.hint}>Scan this QR code to send funds</Text>
        </View>

        {/* Address */}
        <View style={styles.addressContainer}>
          <Text style={styles.label}>Your Address</Text>
          <Pressable
            style={styles.addressBox}
            onPress={handleCopy}
            accessibilityRole="button"
            accessibilityLabel="Copy address">
            <Text
              style={styles.address}
              numberOfLines={1}
              ellipsizeMode="middle">
              {address}
            </Text>
            <MaterialDesignIcon name="content-copy" size={20} color="#0b63ff" />
          </Pressable>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable
            style={[styles.button, styles.buttonSecondary]}
            onPress={handleCopy}>
            <MaterialDesignIcon name="content-copy" size={20} color="#0b63ff" />
            <Text style={[styles.buttonText, styles.buttonTextSecondary]}>
              Copy Address
            </Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.buttonPrimary]}
            onPress={handleShare}>
            <MaterialDesignIcon name="share-variant" size={20} color="#fff" />
            <Text style={styles.buttonText}>Share</Text>
          </Pressable>
        </View>

        {/* Warning */}
        <View style={styles.warning}>
          <MaterialDesignIcon
            name="information-outline"
            size={18}
            color="#ff9500"
          />
          <Text style={styles.warningText}>
            Only send ETH and ERC-20 tokens on Ink Testnet to this address
          </Text>
        </View>
      </View>
    </Modal>
  );
}
