import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import MaterialDesignIcon from '@react-native-vector-icons/material-design-icons';
import {WEBSOCKET_CONFIG, COLORS} from '../constants';
import {formatTime} from '../utils';
import type {Message, ConnectionStatus} from '../types';
import {ChartScreenStyles as styles} from '../styles';

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>('connecting');
  const wsRef = useRef<WebSocket | null>(null);
  const listRef = useRef<FlatList<any> | null>(null);

  useEffect(() => {
    // Use a stable echo server
    const ws = new WebSocket(WEBSOCKET_CONFIG.url);
    wsRef.current = ws;
    setConnectionStatus('connecting');

    ws.onopen = () => {
      setConnectionStatus('connected');
      setMessages(m => [
        ...m,
        {
          id: String(Date.now()),
          text: '🎉 Connected to echo server',
          from: 'remote',
          timestamp: new Date(),
        },
      ]);
    };

    ws.onmessage = ev => {
      setMessages(m => [
        ...m,
        {
          id: String(Date.now()) + Math.random(),
          text: String(ev.data),
          from: 'remote',
          timestamp: new Date(),
        },
      ]);
    };

    ws.onerror = _ev => {
      setConnectionStatus('error');
      setMessages(m => [
        ...m,
        {
          id: String(Date.now()),
          text: '❌ WebSocket error',
          from: 'remote',
          timestamp: new Date(),
        },
      ]);
    };

    ws.onclose = () => {
      setConnectionStatus('disconnected');
      setMessages(m => [
        ...m,
        {
          id: String(Date.now()),
          text: '🔌 Disconnected',
          from: 'remote',
          timestamp: new Date(),
        },
      ]);
    };

    return () => {
      ws.close();
    };
  }, []);

  function send() {
    if (!text.trim()) {
      return;
    }
    const id = String(Date.now()) + Math.random();
    const newMessage: Message = {
      id,
      text: text.trim(),
      from: 'me',
      timestamp: new Date(),
      status: 'sending',
    };
    setMessages(m => [...m, newMessage]);
    try {
      wsRef.current?.send(text.trim());
      // Update status to sent
      setTimeout(() => {
        setMessages(m =>
          m.map(msg => (msg.id === id ? {...msg, status: 'sent'} : msg)),
        );
      }, 100);
    } catch (e) {
      console.warn('send failed', e);
      setMessages(m =>
        m.map(msg => (msg.id === id ? {...msg, status: 'error'} : msg)),
      );
    }
    setText('');
  }

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'connected':
        return COLORS.success;
      case 'connecting':
        return COLORS.warning;
      case 'disconnected':
        return COLORS.textTertiary;
      case 'error':
        return COLORS.error;
      default:
        return COLORS.textTertiary;
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'connected':
        return 'Connected';
      case 'connecting':
        return 'Connecting...';
      case 'disconnected':
        return 'Disconnected';
      case 'error':
        return 'Connection Error';
      default:
        return 'Unknown';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatarContainer}>
            <MaterialDesignIcon
              name="robot"
              size={24}
              color="#0b63ff"
              fallback="🤖"
            />
          </View>
          <View>
            <Text style={styles.headerTitle}>Echo Bot</Text>
            <View style={styles.statusRow}>
              <View
                style={[styles.statusDot, {backgroundColor: getStatusColor()}]}
              />
              <Text style={styles.statusText}>{getStatusText()}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.select({ios: 60, android: 80})}>
        {messages.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialDesignIcon
              name="chat"
              size={64}
              color="#ddd"
              fallback="💬"
            />
            <Text style={styles.emptyTitle}>No messages yet</Text>
            <Text style={styles.emptySubtitle}>
              Send a message to start the conversation
            </Text>
          </View>
        ) : (
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={i => i.id}
            renderItem={({item}) => (
              <View
                style={[
                  styles.messageContainer,
                  item.from === 'me'
                    ? styles.myMessageContainer
                    : styles.theirMessageContainer,
                ]}>
                <View
                  style={[
                    styles.messageBubble,
                    item.from === 'me' ? styles.myMessage : styles.theirMessage,
                  ]}>
                  <Text
                    style={[
                      styles.messageText,
                      item.from === 'me' && styles.myMessageText,
                    ]}>
                    {item.text}
                  </Text>
                  <View style={styles.messageFooter}>
                    <Text
                      style={[
                        styles.timestamp,
                        item.from === 'me' && styles.myTimestamp,
                      ]}>
                      {formatTime(item.timestamp)}
                    </Text>
                    {item.from === 'me' && (
                      <View style={styles.statusIcon}>
                        {item.status === 'sending' ? (
                          <ActivityIndicator size="small" color="#fff" />
                        ) : item.status === 'sent' ? (
                          <MaterialDesignIcon
                            name="check"
                            size={14}
                            color="#fff"
                            fallback="✓"
                          />
                        ) : item.status === 'error' ? (
                          <MaterialDesignIcon
                            name="alert-circle"
                            size={14}
                            color="#ff3b30"
                            fallback="!"
                          />
                        ) : null}
                      </View>
                    )}
                  </View>
                </View>
              </View>
            )}
            style={styles.messagesList}
            contentContainerStyle={styles.messagesContent}
            onContentSizeChange={() =>
              listRef.current?.scrollToEnd({animated: true})
            }
            onLayout={() => listRef.current?.scrollToEnd({animated: true})}
          />
        )}

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={text}
              onChangeText={setText}
              placeholder="Type a message..."
              placeholderTextColor="#999"
              returnKeyType="send"
              onSubmitEditing={send}
              multiline
              maxLength={500}
            />
            <Pressable
              style={[
                styles.sendButton,
                (!text.trim() || connectionStatus !== 'connected') &&
                  styles.sendButtonDisabled,
              ]}
              onPress={send}
              disabled={!text.trim() || connectionStatus !== 'connected'}
              accessibilityRole="button">
              <MaterialDesignIcon
                name="send"
                size={20}
                color="#fff"
                fallback="➤"
              />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
