import React, {useState, useCallback} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  Pressable,
  Platform,
  Animated,
} from 'react-native';
import Account from './screens/Account';
import Settings from './screens/Settings';
import Chat from './screens/Chat';
import ErrorBoundary from './components/ErrorBoundary';
import MaterialDesignIcon from '@react-native-vector-icons/material-design-icons';
import {COLORS, ANIMATION} from './constants';
import type {TabName} from './types';

type Tab = TabName;

export default function Main(): React.JSX.Element {
  const [tab, setTab] = useState<Tab>('Account');

  const handleSwitchToSettings = useCallback(() => {
    setTab('Settings');
  }, []);

  return (
    <ErrorBoundary>
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#fff"
          translucent={false}
        />
        <View style={styles.content}>
          {tab === 'Account' && (
            <Account onSwitchToSettings={handleSwitchToSettings} />
          )}
          {tab === 'Settings' && <Settings />}
          {tab === 'Chat' && <Chat />}
        </View>

        <View style={styles.tabbar}>
          <TabButton
            label="Wallet"
            icon="wallet"
            active={tab === 'Account'}
            onPress={() => setTab('Account')}
          />
          <TabButton
            label="Chat"
            icon="chat"
            active={tab === 'Chat'}
            onPress={() => setTab('Chat')}
          />
          <TabButton
            label="Settings"
            icon="cog"
            active={tab === 'Settings'}
            onPress={() => setTab('Settings')}
          />
        </View>
      </SafeAreaView>
    </ErrorBoundary>
  );
}

interface TabButtonProps {
  label: string;
  icon: string;
  active: boolean;
  onPress: () => void;
}

const TabButton = React.memo(
  ({label, icon, active, onPress}: TabButtonProps) => {
    const scaleValue = React.useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scaleValue, {
        toValue: 0.9,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scaleValue, {
        toValue: 1,
        friction: ANIMATION.spring.friction,
        tension: ANIMATION.spring.tension,
        useNativeDriver: true,
      }).start();
    };
    return (
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        accessibilityState={{selected: active}}
        hitSlop={8}
        android_ripple={{color: 'rgba(11,99,255,0.08)', borderless: true}}
        style={styles.tabButton}>
        <Animated.View
          style={[
            styles.tabContent,
            active && styles.tabContentActive,
            {transform: [{scale: scaleValue}]},
          ]}>
          <View
            style={[
              styles.iconContainer,
              active && styles.iconContainerActive,
            ]}>
            <MaterialDesignIcon
              name={icon}
              size={24}
              color={active ? '#0b63ff' : '#999'}
              fallback="•"
            />
          </View>
          <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
            {label}
          </Text>
          {active && <View style={styles.activeIndicator} />}
        </Animated.View>
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  tabbar: {
    height: Platform.OS === 'ios' ? 72 : 64,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingBottom: Platform.OS === 'ios' ? 8 : 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: -4},
    shadowRadius: 12,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tabContentActive: {
    // Additional styling when active
  },
  iconContainer: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    marginBottom: 2,
  },
  iconContainerActive: {
    backgroundColor: '#eef4ff',
  },
  tabLabel: {
    fontSize: 11,
    color: COLORS.textTertiary,
    fontWeight: '500',
    marginTop: 2,
  },
  tabLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  activeIndicator: {
    position: 'absolute',
    top: -8,
    width: 32,
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
});
