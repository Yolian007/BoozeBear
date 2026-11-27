import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors, radii, spacing } from '@/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  borderColor?: string;
  accentColor?: string;
  glow?: boolean;
  glowColor?: string;
}

export default function GlassCard({
  children,
  style,
  borderColor = colors.border,
  accentColor,
  glow = false,
  glowColor,
}: GlassCardProps) {
  return (
    <View
      style={[
        styles.card,
        { borderColor },
        glow && {
          borderColor: glowColor || colors.amber,
          boxShadow: `0 8px 30px ${glowColor ? `${glowColor}33` : 'rgba(255, 184, 0, 0.25)'}`,
        },
        accentColor ? { borderTopWidth: 4, borderTopColor: accentColor } : null,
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
    borderWidth: 2,
    borderCurve: 'continuous',
    boxShadow: '0 12px 35px rgba(0, 0, 0, 0.55)',
  },
});
