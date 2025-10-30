/**
 * TypeScript Types
 * Centralized type definitions for the application
 */

// Transaction Types
export type TransactionType = 'send' | 'receive';
export type TransactionStatus = 'pending' | 'confirmed' | 'failed';

export interface Transaction {
  hash: string;
  type: TransactionType;
  amount: string;
  to?: string;
  from?: string;
  timestamp: number;
  status: TransactionStatus;
  blockNumber?: string;
  gasUsed?: string;
}

// Message Types
export type MessageFrom = 'me' | 'remote';
export type MessageStatus = 'sending' | 'sent' | 'error';

export interface Message {
  id: string;
  text: string;
  from: MessageFrom;
  timestamp: Date;
  status?: MessageStatus;
}

// Connection Status
export type ConnectionStatus =
  | 'connecting'
  | 'connected'
  | 'disconnected'
  | 'error';

// Tab Types
export type TabName = 'Account' | 'Settings' | 'Chat';

// Component Props Types
export interface TabButtonProps {
  label: string;
  icon: string;
  active: boolean;
  onPress: () => void;
}

export interface SettingItemProps {
  icon: string;
  title: string;
  value?: string;
  onPress?: () => void;
  showArrow?: boolean;
  valueColor?: string;
}

export interface ModalProps {
  visible: boolean;
  onClose: () => void;
}

export interface ReceiveModalProps extends ModalProps {
  address: string;
}

export interface SendModalProps extends ModalProps {
  maxBalance: string;
  onSuccess?: () => void;
}

export interface TransactionHistoryProps {
  address?: string;
  onRefresh?: () => void;
}

// Balance Types
export interface Balances {
  eth: string | null;
  token: string | null;
  tokenSymbol: string;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: unknown;
}

// Network Types
export interface NetworkInfo {
  chainId: number;
  name: string;
  rpcUrl: string;
  explorerUrl: string;
  symbol: string;
  decimals: number;
}

// Validation Result
export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
