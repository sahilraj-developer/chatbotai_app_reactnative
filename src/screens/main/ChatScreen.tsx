import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { colors, typography, spacing, borderRadius } from '../../theme/theme';
import Icon from 'react-native-vector-icons/Feather';
import axios from 'axios';
import { useAuth } from '../../navigation/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;

interface Message {
  _id: string;
  text: string;
  sender: 'user' | 'bot';
}

export const ChatScreen: React.FC<Props> = ({ navigation, route }) => {
  const { botName } = route.params;
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const { token } = useAuth();
  
  // Use a hardcoded user ID for testing since we don't have full JWT decoding in the frontend yet
  // In a real app, this would come from the decoded JWT or user context.
  const userId = '64abcd123456789012345678'; 

  // Fetch history
  const fetchHistory = async () => {
    try {
      const response = await axios.get(`http://10.0.2.2:5000/api/chat/history/${userId}`);
      if (response.data && response.data.length > 0) {
        setMessages(response.data);
      } else if (messages.length === 0) {
        setMessages([{ _id: '1', text: `Hello! I am ${botName}. How can I help you today?`, sender: 'bot' }]);
      }
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  React.useEffect(() => {
    fetchHistory();
    // Poll for new messages every 3 seconds
    const interval = setInterval(fetchHistory, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const newMessageText = inputText.trim();
    setInputText('');

    // Optimistically add to UI
    const optimisticMessage: Message = {
      _id: Date.now().toString(),
      text: newMessageText,
      sender: 'user',
    };
    setMessages((prev) => [...prev, optimisticMessage]);

    try {
      await axios.post('http://10.0.2.2:5000/api/chat/message', {
        userId,
        text: newMessageText,
      });
      // The AI response will be picked up by the polling interval
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.messageWrapper, isUser ? styles.messageWrapperUser : styles.messageWrapperBot]}>
        <View style={[styles.messageBubble, isUser ? styles.messageBubbleUser : styles.messageBubbleBot]}>
          <Text style={[styles.messageText, isUser ? styles.messageTextUser : styles.messageTextBot]}>
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Icon name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{botName}</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="more-horizontal" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        style={styles.keyboardAvoid} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item._id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messageList}
        />

        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachButton}>
            <Icon name="plus" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor={colors.textSecondary}
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity 
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]} 
            onPress={handleSend}
            disabled={!inputText.trim()}
          >
            <Icon name="send" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.h3,
  },
  iconButton: {
    padding: spacing.xs,
  },
  keyboardAvoid: {
    flex: 1,
  },
  messageList: {
    padding: spacing.lg,
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  messageWrapper: {
    marginBottom: spacing.md,
    flexDirection: 'row',
  },
  messageWrapperUser: {
    justifyContent: 'flex-end',
  },
  messageWrapperBot: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.lg,
  },
  messageBubbleUser: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  messageBubbleBot: {
    backgroundColor: colors.card,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    ...typography.body,
  },
  messageTextUser: {
    color: colors.white,
  },
  messageTextBot: {
    color: colors.text,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  attachButton: {
    padding: spacing.sm,
    marginBottom: spacing.xs,
  },
  input: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm + 2,
    paddingBottom: spacing.sm + 2,
    minHeight: 40,
    maxHeight: 100,
    marginHorizontal: spacing.sm,
    ...typography.body,
  },
  sendButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  sendButtonDisabled: {
    backgroundColor: colors.border,
  },
});
