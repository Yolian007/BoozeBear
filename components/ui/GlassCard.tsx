import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors, radii, spacing } from '@/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  borderColor?: string;
  glow?: boolean;
}

export default function GlassCard({
  children,
  style,
  borderColor,
  glow = false,
}: GlassCardProps) {
  return (
    <View
      style={[
        styles.card,
        borderColor ? { borderColor } : null,
        glow ? styles.glow : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderCurve: 'continuous',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
  },
  glow: {
    borderColor: colors.borderLight,
    boxShadow: '0 10px 35px rgba(245, 158, 11, 0.15)',
  },
});
