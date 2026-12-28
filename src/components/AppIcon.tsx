import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

export type AppIconName =
  | 'check'
  | 'plus'
  | 'close'
  | 'search'
  | 'sun'
  | 'moon'
  | 'pencil'
  | 'trash'
  | 'person'
  | 'work'
  | 'health'
  | 'errands'
  | 'study'
  | 'sparkles'
  | 'done'
  | 'arrowUp'
  | 'settings';

interface AppIconProps {
  name: AppIconName;
  size?: number;
  color: string;
  spinTrigger?: number;
}

/**
 * Pure React Native vector-free icons so no extra native font linking is needed.
 */
export function AppIcon({ name, size = 18, color, spinTrigger = 0 }: AppIconProps) {
  const stroke = Math.max(1.75, size * 0.11);

  switch (name) {
    case 'check':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.58,
              height: size * 0.32,
              borderLeftWidth: stroke * 1.15,
              borderBottomWidth: stroke * 1.15,
              borderColor: color,
              transform: [{ rotate: '-45deg' }, { translateY: -size * 0.08 }],
            }}
          />
        </View>
      );

    case 'done':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.72,
              height: size * 0.72,
              borderRadius: size * 0.18,
              borderWidth: stroke,
              borderColor: color,
              justifyContent: 'center',
              gap: size * 0.11,
              paddingHorizontal: size * 0.14,
            }}
          >
            <View style={{ height: stroke * 0.9, borderRadius: stroke, backgroundColor: color }} />
            <View style={{ width: '70%', height: stroke * 0.9, borderRadius: stroke, backgroundColor: color }} />
          </View>
        </View>
      );

    case 'plus':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              position: 'absolute',
              width: size * 0.62,
              height: stroke,
              borderRadius: stroke,
              backgroundColor: color,
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: stroke,
              height: size * 0.62,
              borderRadius: stroke,
              backgroundColor: color,
            }}
          />
        </View>
      );

    case 'close':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              position: 'absolute',
              width: size * 0.62,
              height: stroke,
              borderRadius: stroke,
              backgroundColor: color,
              transform: [{ rotate: '45deg' }],
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: size * 0.62,
              height: stroke,
              borderRadius: stroke,
              backgroundColor: color,
              transform: [{ rotate: '-45deg' }],
            }}
          />
        </View>
      );

    case 'search':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.56,
              height: size * 0.56,
              borderRadius: size * 0.28,
              borderWidth: stroke,
              borderColor: color,
              transform: [
                { translateX: -size * 0.08 },
                { translateY: -size * 0.08 },
              ],
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: size * 0.3,
              height: stroke,
              borderRadius: stroke,
              backgroundColor: color,
              transform: [
                { translateX: size * 0.2 },
                { translateY: size * 0.2 },
                { rotate: '45deg' },
              ],
            }}
          />
        </View>
      );

    case 'sun':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.42,
              height: size * 0.42,
              borderRadius: size * 0.21,
              borderWidth: stroke,
              borderColor: color,
            }}
          />
          {[0, 45, 90, 135].map(deg => (
            <View
              key={deg}
              style={{
                position: 'absolute',
                width: size * 0.86,
                height: stroke,
                flexDirection: 'row',
                justifyContent: 'space-between',
                transform: [{ rotate: `${deg}deg` }],
              }}>
              <View
                style={{
                  width: size * 0.14,
                  height: stroke,
                  borderRadius: stroke,
                  backgroundColor: color,
                }}
              />
              <View
                style={{
                  width: size * 0.14,
                  height: stroke,
                  borderRadius: stroke,
                  backgroundColor: color,
                }}
              />
            </View>
          ))}
        </View>
      );

    case 'moon':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.68,
              height: size * 0.68,
              borderRadius: size * 0.34,
              borderWidth: stroke * 1.15,
              borderColor: color,
              borderTopColor: 'transparent',
              borderRightColor: 'transparent',
              transform: [{ rotate: '45deg' }],
            }}
          />
        </View>
      );

    case 'pencil':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.62,
              height: size * 0.24,
              borderWidth: stroke,
              borderColor: color,
              borderRadius: 2,
              transform: [{ rotate: '-45deg' }],
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: size * 0.14,
              height: stroke,
              backgroundColor: color,
              borderRadius: 1,
              transform: [
                { translateX: -size * 0.24 },
                { translateY: size * 0.24 },
                { rotate: '-45deg' },
              ],
            }}
          />
        </View>
      );

    case 'trash':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.26,
              height: stroke * 0.9,
              borderRadius: 1,
              backgroundColor: color,
              marginBottom: 1,
            }}
          />
          <View
            style={{
              width: size * 0.68,
              height: stroke,
              borderRadius: stroke,
              backgroundColor: color,
              marginBottom: 1.5,
            }}
          />
          <View
            style={{
              width: size * 0.5,
              height: size * 0.44,
              borderWidth: stroke,
              borderTopWidth: 0,
              borderColor: color,
              borderBottomLeftRadius: 3,
              borderBottomRightRadius: 3,
            }}
          />
        </View>
      );

    case 'sparkles':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.56,
              height: size * 0.56,
              borderRadius: size * 0.28,
              borderWidth: stroke * 1.1,
              borderColor: color,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                width: size * 0.2,
                height: size * 0.2,
                borderRadius: size * 0.1,
                backgroundColor: color,
              }}
            />
          </View>
        </View>
      );

    case 'person':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.34,
              height: size * 0.34,
              borderRadius: size * 0.17,
              backgroundColor: color,
              marginBottom: size * 0.06,
            }}
          />
          <View
            style={{
              width: size * 0.58,
              height: size * 0.28,
              borderTopLeftRadius: size * 0.28,
              borderTopRightRadius: size * 0.28,
              backgroundColor: color,
            }}
          />
        </View>
      );

    case 'work':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.3,
              height: size * 0.14,
              borderWidth: stroke * 0.85,
              borderBottomWidth: 0,
              borderColor: color,
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
            }}
          />
          <View
            style={{
              width: size * 0.68,
              height: size * 0.46,
              borderWidth: stroke * 0.9,
              borderColor: color,
              borderRadius: 3,
            }}
          />
        </View>
      );

    case 'health':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              position: 'absolute',
              width: size * 0.56,
              height: stroke * 1.15,
              borderRadius: stroke,
              backgroundColor: color,
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: stroke * 1.15,
              height: size * 0.56,
              borderRadius: stroke,
              backgroundColor: color,
            }}
          />
        </View>
      );

    case 'errands':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.34,
              height: size * 0.18,
              borderWidth: stroke * 0.85,
              borderBottomWidth: 0,
              borderColor: color,
              borderTopLeftRadius: size * 0.17,
              borderTopRightRadius: size * 0.17,
            }}
          />
          <View
            style={{
              width: size * 0.62,
              height: size * 0.44,
              borderWidth: stroke * 0.9,
              borderColor: color,
              borderRadius: 3,
            }}
          />
        </View>
      );

    case 'study':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.56,
              height: size * 0.66,
              borderWidth: stroke * 0.9,
              borderColor: color,
              borderRadius: 2.5,
              justifyContent: 'space-evenly',
              paddingHorizontal: 2,
            }}>
            <View style={{ height: 1.25, backgroundColor: color }} />
            <View style={{ height: 1.25, backgroundColor: color }} />
          </View>
        </View>
      );

    case 'arrowUp':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.42,
              height: size * 0.42,
              borderLeftWidth: stroke * 1.15,
              borderTopWidth: stroke * 1.15,
              borderColor: color,
              borderTopLeftRadius: 1.5,
              transform: [{ rotate: '45deg' }, { translateY: size * 0.12 }],
            }}
          />
        </View>
      );

    case 'settings':
      return (
        <AnimatedGear
          size={size}
          color={color}
          stroke={stroke}
          spinTrigger={spinTrigger}
        />
      );
  }
}

function AnimatedGear({
  size,
  color,
  stroke,
  spinTrigger,
}: {
  size: number;
  color: string;
  stroke: number;
  spinTrigger: number;
}) {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (spinTrigger === 0) return;
    spin.setValue(0);
    Animated.timing(spin, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [spinTrigger, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const toothWidth = size * 0.24;
  const toothHeight = size * 0.18;
  const line = Math.max(1.6, stroke * 0.95);

  return (
    <Animated.View
      style={[
        styles.center,
        { width: size, height: size, transform: [{ rotate }] },
      ]}
    >
      {/* 8 outline gear teeth */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
        <View
          key={deg}
          style={{
            position: 'absolute',
            width: toothWidth,
            height: toothHeight,
            borderWidth: line,
            borderBottomWidth: 0,
            borderColor: color,
            borderTopLeftRadius: 2.5,
            borderTopRightRadius: 2.5,
            transform: [
              { rotate: `${deg}deg` },
              { translateY: -size * 0.36 },
            ],
          }}
        />
      ))}

      {/* Outer ring */}
      <View
        style={{
          position: 'absolute',
          width: size * 0.62,
          height: size * 0.62,
          borderRadius: size * 0.31,
          borderWidth: line,
          borderColor: color,
        }}
      />

      {/* Inner hollow hole ring */}
      <View
        style={{
          position: 'absolute',
          width: size * 0.32,
          height: size * 0.32,
          borderRadius: size * 0.16,
          borderWidth: line,
          borderColor: color,
        }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
