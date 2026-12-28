import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ThemePalette } from '../constants/theme';
import { AppIcon } from './AppIcon';

interface AIChatModalProps {
  theme: ThemePalette;
  totalTasks: number;
  completedTasks: number;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

const QUICK_PROMPTS = [
  'Plan my day',
  'Summarize tasks',
  'Workout tip',
  'Focus advice',
];

function getTimeLabel(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildReply(
  prompt: string,
  totalTasks: number,
  completedTasks: number,
): string {
  const active = Math.max(0, totalTasks - completedTasks);
  const lower = prompt.toLowerCase();

  if (lower.includes('plan')) {
    return `Here is your game plan:\n• Tackle your top ${Math.min(3, active || 1)} active task(s) in a 25-min focus block.\n• Take a 5-min breather.\n• Finish one quick task to lock in momentum.`;
  }
  if (lower.includes('summar') || lower.includes('status') || lower.includes('task')) {
    const rate =
      totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    return `Task Snapshot:\n• Total: ${totalTasks}\n• Completed: ${completedTasks}\n• Active: ${active}\n• Completion Rate: ${rate}%`;
  }
  if (lower.includes('workout') || lower.includes('fitness') || lower.includes('walk')) {
    return 'Try a 20-min brisk walk or 10 mins of stretching today. Don’t forget to drink 8 glasses of water!';
  }
  if (lower.includes('focus') || lower.includes('tip') || lower.includes('advice')) {
    return 'Silence notifications for 25 minutes, pick your single highest-impact task, and finish it before switching context.';
  }
  return `You have ${active} active task(s) remaining. Ask me to plan your day, summarize tasks, or share a workout tip!`;
}

export function AIChatModal({
  theme,
  totalTasks,
  completedTasks,
}: AIChatModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Hi Avneesh! Ask me to plan your day, summarize your tasks, or suggest a quick workout.',
      time: getTimeLabel(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;
    const now = Date.now();
    const userMsg: ChatMessage = {
      id: `u-${now}`,
      sender: 'user',
      text: trimmed,
      time: getTimeLabel(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 80);

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: 'ai',
        text: buildReply(trimmed, totalTasks, completedTasks),
        time: getTimeLabel(),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsThinking(false);
      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 80);
    }, 3000);
  };

  const clearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'ai',
        text: 'Chat cleared! How can I help you stay productive today?',
        time: getTimeLabel(),
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* Clean Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.aiAvatar, { backgroundColor: theme.accent }]}>
            <AppIcon name="sparkles" size={18} color="#FFFFFF" />
            <View
              style={[
                styles.onlineDot,
                { borderColor: theme.background, backgroundColor: theme.success },
              ]}
            />
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
              AI Assistant
            </Text>
            <Text style={[styles.headerSub, { color: theme.textSecondary }]}>
              Online · Smart Task Helper
            </Text>
          </View>
        </View>

        <Pressable
          onPress={clearChat}
          accessibilityLabel="Clear chat"
          style={[
            styles.clearBtn,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <AppIcon name="trash" size={15} color={theme.textSecondary} />
        </Pressable>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {messages.map(msg => {
          const isUser = msg.sender === 'user';
          return (
            <View
              key={msg.id}
              style={[
                styles.msgRow,
                isUser ? styles.msgRowUser : styles.msgRowAi,
              ]}
            >
              {!isUser ? (
                <View
                  style={[
                    styles.miniAvatar,
                    { backgroundColor: theme.accentSoft },
                  ]}
                >
                  <AppIcon name="sparkles" size={12} color={theme.accent} />
                </View>
              ) : null}

              <View
                style={[
                  styles.bubbleGroup,
                  isUser ? styles.alignEnd : styles.alignStart,
                ]}
              >
                <View
                  style={[
                    styles.bubble,
                    isUser
                      ? [
                          styles.bubbleUser,
                          { backgroundColor: theme.accent },
                        ]
                      : [
                          styles.bubbleAi,
                          {
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                          },
                        ],
                  ]}
                >
                  <Text
                    style={[
                      styles.bubbleText,
                      { color: isUser ? '#FFFFFF' : theme.textPrimary },
                    ]}
                  >
                    {msg.text}
                  </Text>
                </View>
                <Text style={[styles.timeText, { color: theme.textMuted }]}>
                  {msg.time}
                </Text>
              </View>
            </View>
          );
        })}
        {isThinking ? (
          <View style={[styles.msgRow, styles.msgRowAi]}>
            <View
              style={[
                styles.miniAvatar,
                { backgroundColor: theme.accentSoft },
              ]}
            >
              <AppIcon name="sparkles" size={12} color={theme.accent} />
            </View>
            <View
              style={[
                styles.bubble,
                styles.bubbleAi,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.bubbleText, { color: theme.textMuted }]}>
                Searching &amp; thinking...
              </Text>
            </View>
          </View>
        ) : null}
      </ScrollView>

      {/* Quick Prompt Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.promptsRow}
        style={styles.promptsWrap}
      >
        {QUICK_PROMPTS.map(prompt => (
          <Pressable
            key={prompt}
            onPress={() => sendMessage(prompt)}
            style={[
              styles.promptChip,
              { backgroundColor: theme.accentSoft, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.promptText, { color: theme.accent }]}>
              {prompt}
            </Text>
          </Pressable>
        ))}
        {isThinking ? (
          <View style={[styles.msgRow, styles.msgRowAi]}>
            <View
              style={[
                styles.miniAvatar,
                { backgroundColor: theme.accentSoft },
              ]}
            >
              <AppIcon name="sparkles" size={12} color={theme.accent} />
            </View>
            <View
              style={[
                styles.bubble,
                styles.bubbleAi,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.bubbleText, { color: theme.textMuted }]}>
                Searching &amp; thinking...
              </Text>
            </View>
          </View>
        ) : null}
      </ScrollView>

      {/* Sleek Floating Input Bar above bottom nav */}
      <View style={styles.inputOuter}>
        <View
          style={[
            styles.inputCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              shadowColor: theme.shadow,
            },
          ]}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Message AI Assistant..."
            placeholderTextColor={theme.textMuted}
            returnKeyType="send"
            onSubmitEditing={() => sendMessage(input)}
            style={[styles.input, { color: theme.textPrimary }]}
          />
          <Pressable
            onPress={() => sendMessage(input)}
            accessibilityLabel="Send message"
            style={[
              styles.sendBtn,
              {
                backgroundColor: input.trim()
                  ? theme.accent
                  : theme.surfaceMuted,
              },
            ]}
          >
            <AppIcon
              name="arrowUp"
              size={16}
              color={input.trim() ? '#FFFFFF' : theme.textMuted}
            />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 54 : 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  aiAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 1,
  },
  clearBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messagesContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 12,
  },
  msgRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  msgRowUser: {
    justifyContent: 'flex-end',
  },
  msgRowAi: {
    justifyContent: 'flex-start',
  },
  miniAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  bubbleGroup: {
    maxWidth: '78%',
  },
  alignEnd: {
    alignItems: 'flex-end',
  },
  alignStart: {
    alignItems: 'flex-start',
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 20,
  },
  bubbleUser: {
    borderBottomRightRadius: 6,
  },
  bubbleAi: {
    borderWidth: 1,
    borderBottomLeftRadius: 6,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  timeText: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
    marginHorizontal: 4,
  },
  promptsWrap: {
    flexGrow: 0,
  },
  promptsRow: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 8,
    gap: 8,
  },
  promptChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  promptText: {
    fontSize: 12,
    fontWeight: '700',
  },
  inputOuter: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 98,
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 26,
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  input: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 7,
    paddingRight: 8,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
