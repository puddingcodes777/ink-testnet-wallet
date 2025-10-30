/**
 * Formatting Utilities
 * Helper functions for formatting data consistently across the app
 */

/**
 * Format an Ethereum address to a shorter version
 * @param address - The full Ethereum address
 * @param startChars - Number of characters to show at start (default: 6)
 * @param endChars - Number of characters to show at end (default: 4)
 * @returns Formatted address (e.g., "0x1234...5678")
 */
export function formatAddress(
  address?: string | null,
  startChars: number = 6,
  endChars: number = 4,
): string {
  if (!address) {
    return 'Unknown';
  }
  if (address.length <= startChars + endChars) {
    return address;
  }
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

/**
 * Format a number to a specific decimal places
 * @param value - The number to format
 * @param decimals - Number of decimal places (default: 6)
 * @returns Formatted number string
 */
export function formatNumber(
  value: number | string,
  decimals: number = 6,
): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (!Number.isFinite(num)) {
    return '0';
  }

  const formatted = num.toFixed(decimals);
  // Remove trailing zeros
  return parseFloat(formatted).toString();
}

/**
 * Format a balance with symbol
 * @param balance - The balance value
 * @param symbol - The currency symbol
 * @param decimals - Number of decimal places
 * @returns Formatted balance string
 */
export function formatBalance(
  balance: string | number | null | undefined,
  symbol: string = 'ETH',
  decimals: number = 6,
): string {
  if (balance === null || balance === undefined) {
    return `— ${symbol}`;
  }
  const formatted = formatNumber(balance, decimals);
  return `${formatted} ${symbol}`;
}

/**
 * Format a timestamp to relative time
 * @param timestamp - The timestamp in milliseconds
 * @returns Relative time string (e.g., "2h ago", "Just now")
 */
export function formatRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diffMs = now - timestamp;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) {
    return 'Just now';
  }
  if (diffMins < 60) {
    return `${diffMins}m ago`;
  }
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }
  if (diffDays < 7) {
    return `${diffDays}d ago`;
  }

  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year:
      date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
  });
}

/**
 * Format a date to time string
 * @param date - The date object or timestamp
 * @param use24Hour - Use 24-hour format (default: false)
 * @returns Formatted time string
 */
export function formatTime(
  date: Date | number,
  use24Hour: boolean = false,
): string {
  const dateObj = typeof date === 'number' ? new Date(date) : date;
  return dateObj.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: !use24Hour,
  });
}

/**
 * Format a large number with K, M, B suffixes
 * @param value - The number to format
 * @returns Formatted string (e.g., "1.5K", "2.3M")
 */
export function formatCompactNumber(value: number): string {
  if (value < 1000) {
    return value.toString();
  }
  if (value < 1000000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  if (value < 1000000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  return `${(value / 1000000000).toFixed(1)}B`;
}

/**
 * Format a transaction hash
 * @param hash - The transaction hash
 * @returns Formatted hash
 */
export function formatTxHash(hash?: string): string {
  return formatAddress(hash, 10, 8);
}

/**
 * Validate if string is a valid Ethereum address format
 * @param address - The address to validate
 * @returns true if valid format
 */
export function isValidAddressFormat(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * Truncate text to a maximum length
 * @param text - The text to truncate
 * @param maxLength - Maximum length
 * @param suffix - Suffix to add (default: "...")
 * @returns Truncated text
 */
export function truncateText(
  text: string,
  maxLength: number,
  suffix: string = '...',
): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength - suffix.length) + suffix;
}
