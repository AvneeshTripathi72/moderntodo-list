import React from 'react';
import { StyleSheet, View } from 'react-native';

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
}

/**
 * Pure React Native vector-free icons so no extra native font linking is needed.
 */
export function AppIcon({ name, size = 18, color }: AppIconProps) {
  const stroke = Math.max(1.75, size * 0.11);

  switch (name) {
    case 'check':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.56,
              height: size * 0.3,
              borderLeftWidth: stroke,
              borderBottomWidth: stroke,
              borderColor: color,
              transform: [{ rotate: '-45deg' }, { translateY: -size * 0.07 }],
            }}
          />
        </View>
      );

    case 'done':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.44,
              height: size * 0.24,
              borderLeftWidth: stroke,
              borderBottomWidth: stroke,
              borderColor: color,
              transform: [
                { rotate: '-45deg' },
                { translateX: -size * 0.14 },
                { translateY: -size * 0.04 },
              ],
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: size * 0.44,
              height: size * 0.24,
              borderLeftWidth: stroke,
              borderBottomWidth: stroke,
              borderColor: color,
              transform: [
                { rotate: '-45deg' },
                { translateX: size * 0.1 },
                { translateY: -size * 0.04 },
              ],
            }}
          />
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
              width: size * 0.5,
              height: size * 0.5,
              borderWidth: stroke,
              borderColor: color,
              borderRadius: 3,
              transform: [{ rotate: '45deg' }],
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: size * 0.18,
              height: size * 0.18,
              borderRadius: size * 0.09,
              backgroundColor: color,
              top: size * 0.1,
              right: size * 0.1,
            }}
          />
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
              width: size * 0.48,
              height: size * 0.48,
              borderLeftWidth: stroke * 1.1,
              borderTopWidth: stroke * 1.1,
              borderColor: color,
              transform: [{ rotate: '45deg' }, { translateY: size * 0.12 }],
            }}
          />
        </View>
      );

    case 'settings':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.72,
              height: size * 0.72,
              borderRadius: size * 0.36,
              borderWidth: stroke * 1.15,
              borderColor: color,
              borderStyle: 'dashed',
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: size * 0.28,
              height: size * 0.28,
              borderRadius: size * 0.14,
              borderWidth: stroke,
              borderColor: color,
            }}
          />
        </View>
      );
  }
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
