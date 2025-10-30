/**
 * Clipboard Utilities
 * Helper functions for clipboard operations
 */

import {Clipboard, Alert} from 'react-native';

/**
 * Copy text to clipboard with user feedback
 * @param text - The text to copy
 * @param successMessage - Success message to show
 * @returns Promise that resolves when copied
 */
export async function copyToClipboard(
  text: string,
  successMessage: string = 'Copied to clipboard',
): Promise<boolean> {
  try {
    await Clipboard.setString(text);
    Alert.alert('✓ Copied', successMessage);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    Alert.alert('Error', 'Failed to copy to clipboard');
    return false;
  }
}

/**
 * Copy address to clipboard
 * @param address - The Ethereum address
 * @returns Promise that resolves when copied
 */
export async function copyAddress(address: string): Promise<boolean> {
  return copyToClipboard(address, 'Address copied to clipboard');
}

/**
 * Copy transaction hash to clipboard
 * @param hash - The transaction hash
 * @returns Promise that resolves when copied
 */
export async function copyTxHash(hash: string): Promise<boolean> {
  return copyToClipboard(hash, 'Transaction hash copied to clipboard');
}

/**
 * Get text from clipboard
 * @returns Promise with clipboard text
 */
export async function getClipboardText(): Promise<string | null> {
  try {
    const text = await Clipboard.getString();
    return text;
  } catch (error) {
    console.error('Failed to get clipboard text:', error);
    return null;
  }
}
