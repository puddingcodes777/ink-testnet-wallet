/**
 * Error Handler Utilities
 * Centralized error handling and logging
 */

import {Alert} from 'react-native';
import type {AppError} from '../types';

/**
 * Parse error object to AppError format
 * @param error - The error to parse
 * @returns AppError object
 */
export function parseError(error: unknown): AppError {
  if (error instanceof Error) {
    return {
      code: 'ERROR',
      message: error.message,
      details: error,
    };
  }

  if (typeof error === 'string') {
    return {
      code: 'ERROR',
      message: error,
    };
  }

  return {
    code: 'UNKNOWN_ERROR',
    message: 'An unknown error occurred',
    details: error,
  };
}

/**
 * Show error alert to user
 * @param error - The error to display
 * @param title - Alert title (default: "Error")
 */
export function showErrorAlert(error: unknown, title: string = 'Error'): void {
  const appError = parseError(error);
  Alert.alert(title, appError.message);
}

/**
 * Log error to console with context
 * @param context - Context where error occurred
 * @param error - The error to log
 */
export function logError(context: string, error: unknown): void {
  const appError = parseError(error);
  console.error(`[${context}]`, {
    code: appError.code,
    message: appError.message,
    details: appError.details,
  });
}

/**
 * Handle async operation with error handling
 * @param operation - Async function to execute
 * @param onError - Error handler callback
 * @returns Result of operation or null on error
 */
export async function handleAsync<T>(
  operation: () => Promise<T>,
  onError?: (error: AppError) => void,
): Promise<T | null> {
  try {
    return await operation();
  } catch (error) {
    const appError = parseError(error);

    if (onError) {
      onError(appError);
    } else {
      logError('handleAsync', appError);
    }

    return null;
  }
}

/**
 * Create a safe async function wrapper
 * @param fn - Function to wrap
 * @param context - Context for error logging
 * @returns Wrapped function that handles errors
 */
export function createSafeAsync<TArgs extends unknown[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>,
  context: string,
): (...args: TArgs) => Promise<TReturn | null> {
  return async (...args: TArgs) => {
    try {
      return await fn(...args);
    } catch (error) {
      logError(context, error);
      return null;
    }
  };
}

/**
 * Retry an async operation
 * @param operation - Operation to retry
 * @param maxRetries - Maximum number of retries
 * @param delay - Delay between retries in ms
 * @returns Result of operation
 */
export async function retryAsync<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000,
): Promise<T> {
  let lastError: unknown;

  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (i < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
}
