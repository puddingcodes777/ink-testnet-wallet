import React, {useState} from 'react';
import {View, Text, Pressable, Alert, ScrollView, Switch} from 'react-native';
import {useAccount, useDisconnect, useChainId} from 'wagmi';
import {AppKitButton} from '@reown/appkit-wagmi-react-native';
import MaterialDesignIcon from '@react-native-vector-icons/material-design-icons';
import {copyAddress, formatAddress} from '../utils';
import {APP_CONFIG, NETWORK_CONFIG, COLORS} from '../constants';
import type {SettingItemProps} from '../types';
import {SettingScreenStyles as styles} from '../styles';

const SettingItem = React.memo(
  ({
    icon,
    title,
    value,
    onPress,
    showArrow = false,
    valueColor = '#666',
  }: SettingItemProps) => (
    <Pressable
      style={styles.settingItem}
      onPress={onPress}
      disabled={!onPress}
      android_ripple={{color: '#f0f0f0'}}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>
          <MaterialDesignIcon
            name={icon}
            size={20}
            color="#0b63ff"
            fallback="•"
          />
        </View>
        <Text style={styles.settingTitle}>{title}</Text>
      </View>
      <View style={styles.settingRight}>
        {value && (
          <Text
            style={[styles.settingValue, {color: valueColor}]}
            numberOfLines={1}>
            {value}
          </Text>
        )}
        {showArrow && (
          <MaterialDesignIcon
            name="chevron-right"
            size={20}
            color="#999"
            fallback="›"
          />
        )}
      </View>
    </Pressable>
  ),
);

export default function Settings() {
  const {isConnected, address, connector} = useAccount();
  const chainId = useChainId();
  const disconnect = useDisconnect();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const handleDisconnect = () => {
    Alert.alert('Disconnect Wallet', 'Are you sure you want to disconnect?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Disconnect',
        style: 'destructive',
        onPress: () => disconnect.disconnect?.(),
      },
    ]);
  };

  const getNetworkName = () => {
    if (chainId === NETWORK_CONFIG.chainId) return NETWORK_CONFIG.name;
    return `Chain ${chainId}`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Settings</Text>

      {/* Connection Status Card */}
      {!isConnected ? (
        <View style={styles.connectCard}>
          <View style={styles.connectHeader}>
            <View style={styles.disconnectedIcon}>
              <MaterialDesignIcon
                name="link-variant-off"
                size={32}
                color="#ff9500"
                fallback="🔗"
              />
            </View>
            <Text style={styles.connectTitle}>Not Connected</Text>
            <Text style={styles.connectSubtitle}>
              Connect your wallet to access all features
            </Text>
          </View>
          <View style={styles.connectButtonWrapper}>
            <AppKitButton />
          </View>
        </View>
      ) : (
        <View style={styles.connectedCard}>
          <View style={styles.connectedHeader}>
            <View style={styles.connectedIcon}>
              <MaterialDesignIcon
                name="check-circle"
                size={24}
                color="#34c759"
                fallback="✓"
              />
            </View>
            <View style={styles.connectedInfo}>
              <Text style={styles.connectedTitle}>Connected</Text>
              <Text style={styles.connectedSubtitle}>
                {connector?.name || 'Wallet'}
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Account Section */}
      {isConnected && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ACCOUNT</Text>
          <View style={styles.card}>
            <SettingItem
              icon="wallet"
              title="Wallet Address"
              value={formatAddress(address)}
              onPress={() => copyAddress(String(address))}
              showArrow={false}
              valueColor={COLORS.primary}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="lan"
              title="Network"
              value={getNetworkName()}
              valueColor={COLORS.success}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="logout"
              title="Disconnect Wallet"
              onPress={handleDisconnect}
              showArrow={true}
              valueColor={COLORS.error}
            />
          </View>
        </View>
      )}

      {/* Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PREFERENCES</Text>
        <View style={styles.card}>
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={styles.settingIcon}>
                <MaterialDesignIcon
                  name="bell"
                  size={20}
                  color="#0b63ff"
                  fallback="🔔"
                />
              </View>
              <Text style={styles.settingTitle}>Notifications</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{false: '#e0e0e0', true: '#0b63ff40'}}
              thumbColor={notificationsEnabled ? '#0b63ff' : '#f4f3f4'}
            />
          </View>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ABOUT</Text>
        <View style={styles.card}>
          <SettingItem
            icon="information"
            title="App Version"
            value={APP_CONFIG.version}
          />
          <View style={styles.divider} />
          <SettingItem
            icon="shield-check"
            title="Privacy Policy"
            onPress={() => Alert.alert('Privacy Policy', 'Coming soon...')}
            showArrow={true}
          />
          <View style={styles.divider} />
          <SettingItem
            icon="file-document"
            title="Terms of Service"
            onPress={() => Alert.alert('Terms of Service', 'Coming soon...')}
            showArrow={true}
          />
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>{APP_CONFIG.name}</Text>
        <Text style={styles.footerSubtext}>{APP_CONFIG.description}</Text>
      </View>
    </ScrollView>
  );
}
