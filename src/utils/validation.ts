/**
 * Validation Utilities
 * Helper functions for data validation
 */

import {isAddress} from 'viem';

/**
 * Validate Ethereum address
 * @param address - The address to validate
 * @returns Validation result
 */
export function validateAddress(address: string): {
  isValid: boolean;
  error?: string;
} {
  if (!address || address.trim() === '') {
    return {isValid: false, error: 'Address is required'};
  }

  if (!isAddress(address)) {
    return {isValid: false, error: 'Invalid Ethereum address format'};
  }

  return {isValid: true};
}

/**
 * Validate amount for transaction
 * @param amount - The amount to validate
 * @param maxBalance - Maximum available balance
 * @returns Validation result
 */
export function validateAmount(
  amount: string,
  maxBalance: number,
): {
  isValid: boolean;
  error?: string;
} {
  if (!amount || amount.trim() === '') {
    return {isValid: false, error: 'Amount is required'};
  }

  const numAmount = parseFloat(amount);

  if (isNaN(numAmount)) {
    return {isValid: false, error: 'Invalid amount format'};
  }

  if (numAmount <= 0) {
    return {isValid: false, error: 'Amount must be greater than 0'};
  }

  if (numAmount > maxBalance) {
    return {isValid: false, error: 'Insufficient balance'};
  }

  return {isValid: true};
}

/**
 * Validate message length
 * @param message - The message to validate
 * @param maxLength - Maximum allowed length
 * @returns Validation result
 */
export function validateMessage(
  message: string,
  maxLength: number = 500,
): {
  isValid: boolean;
  error?: string;
} {
  if (!message || message.trim() === '') {
    return {isValid: false, error: 'Message cannot be empty'};
  }

  if (message.length > maxLength) {
    return {
      isValid: false,
      error: `Message must be less than ${maxLength} characters`,
    };
  }

  return {isValid: true};
}

/**
 * Sanitize user input
 * @param input - The input to sanitize
 * @returns Sanitized input
 */
export function sanitizeInput(input: string): string {
  return input.trim().replace(/[\r\n\t]/g, ' ');
}

/**
 * Check if value is a valid number
 * @param value - The value to check
 * @returns true if valid number
 */
export function isValidNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Check if string is empty or whitespace
 * @param str - The string to check
 * @returns true if empty
 */
export function isEmpty(str: string | null | undefined): boolean {
  return !str || str.trim() === '';
}
