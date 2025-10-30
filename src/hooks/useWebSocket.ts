/**
 * useWebSocket Hook
 * Custom hook for WebSocket connection management
 */

import {useState, useEffect, useRef, useCallback} from 'react';
import {WEBSOCKET_CONFIG} from '../constants';

type ConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

interface UseWebSocketOptions {
  url?: string;
  autoConnect?: boolean;
  reconnect?: boolean;
  onMessage?: (data: string) => void;
  onConnect?: () => void;
  onDisconnect?: () => void;
  onError?: (error: Event) => void;
}

interface UseWebSocketReturn {
  status: ConnectionStatus;
  send: (message: string) => boolean;
  connect: () => void;
  disconnect: () => void;
  isConnected: boolean;
}

export function useWebSocket({
  url = WEBSOCKET_CONFIG.url,
  autoConnect = true,
  reconnect = true,
  onMessage,
  onConnect,
  onDisconnect,
  onError,
}: UseWebSocketOptions = {}): UseWebSocketReturn {
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const retryCountRef = useRef(0);

  const clearReconnectTimeout = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
  }, []);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    clearReconnectTimeout();
    setStatus('connecting');

    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus('connected');
        retryCountRef.current = 0;
        onConnect?.();
      };

      ws.onmessage = event => {
        onMessage?.(String(event.data));
      };

      ws.onerror = error => {
        setStatus('error');
        onError?.(error);
        console.error('WebSocket error:', error);
      };

      ws.onclose = () => {
        setStatus('disconnected');
        onDisconnect?.();

        // Reconnect logic
        if (reconnect && retryCountRef.current < WEBSOCKET_CONFIG.maxRetries) {
          retryCountRef.current += 1;
          reconnectTimeoutRef.current = setTimeout(() => {
            console.log(`Reconnecting... Attempt ${retryCountRef.current}`);
            connect();
          }, WEBSOCKET_CONFIG.reconnectDelay);
        }
      };
    } catch (error) {
      console.error('WebSocket connection error:', error);
      setStatus('error');

      // Reconnect on error
      if (reconnect && retryCountRef.current < WEBSOCKET_CONFIG.maxRetries) {
        retryCountRef.current += 1;
        reconnectTimeoutRef.current = setTimeout(() => {
          connect();
        }, WEBSOCKET_CONFIG.reconnectDelay);
      }
    }
  }, [
    url,
    reconnect,
    onConnect,
    onMessage,
    onError,
    onDisconnect,
    clearReconnectTimeout,
  ]);

  const disconnect = useCallback(() => {
    clearReconnectTimeout();
    retryCountRef.current = 0;

    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    setStatus('disconnected');
  }, [clearReconnectTimeout]);

  const send = useCallback((message: string): boolean => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      try {
        wsRef.current.send(message);
        return true;
      } catch (error) {
        console.error('Failed to send message:', error);
        return false;
      }
    }
    return false;
  }, []);

  useEffect(() => {
    if (autoConnect) {
      connect();
    }

    return () => {
      clearReconnectTimeout();
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [autoConnect, connect, clearReconnectTimeout]);

  return {
    status,
    send,
    connect,
    disconnect,
    isConnected: status === 'connected',
  };
}
