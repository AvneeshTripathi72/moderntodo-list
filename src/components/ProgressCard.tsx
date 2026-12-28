import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { ThemePalette } from '../constants/theme';

interface ProgressCardProps {
  total: number;
  completed: number;
  theme: ThemePalette;
}

export function ProgressCard({ total, completed, theme }: ProgressCardProps) {
  const remaining = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const animatedWidth = useRef(new Animated.Value(percent)).current;
  const glowOpacity = useRef(new Animated.Value(0.28)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: percent,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [percent, animatedWidth]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, {
          toValue: 0.48,
          duration: 2400,
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: 0.22,
          duration: 2400,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [glowOpacity]);

  const widthInterpolated = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.accent,
          shadowColor: theme.accent,
        },
      ]}
    >
      {/* Layered soft gradient glow overlays */}
      <Animated.View
        pointerEvents="none"
        style={[styles.orbTopRight, { opacity: glowOpacity }]}
      />
      <View pointerEvents="none" style={styles.orbBottomLeft} />

      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.eyebrow}>YOUR PROGRESS</Text>
          <Text style={styles.headline}>
            {total === 0
              ? 'Ready to start?'
              : remaining === 0
                ? 'All tasks complete!'
                : `${remaining} task${remaining === 1 ? '' : 's'} left`}
          </Text>
        </View>
        <View style={styles.percentPill}>
          <Text style={styles.percentText}>{percent}%</Text>
        </View>
      </View>

      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width: widthInterpolated }]} />
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.statText}>{completed} completed</Text>
        <Text style={styles.statText}>{total} total</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.24,
    shadowRadius: 18,
    elevation: 6,
  },
  orbTopRight: {
    position: 'absolute',
    top: -45,
    right: -35,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#F5D0D8',
  },
  orbBottomLeft: {
    position: 'absolute',
    bottom: -55,
    left: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#3A0E1B',
    opacity: 0.32,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleBlock: {
    flex: 1,
    paddingRight: 12,
  },
  eyebrow: {
    color: 'rgba(255, 248, 245, 0.82)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  headline: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },
  percentPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  percentText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  track: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 10,
  },
  fill: {
    height: '100%',
    backgroundColor: '#FFF5F0',
    borderRadius: 999,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statText: {
    color: 'rgba(255, 248, 245, 0.88)',
    fontSize: 12,
    fontWeight: '600',
  },
});
