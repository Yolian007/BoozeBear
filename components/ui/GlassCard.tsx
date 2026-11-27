import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { borderWidths, colors, radii, spacing } from '@/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  borderColor?: string;
  accentColor?: string;
  glow?: boolean;
  glowColor?: string;
}

/**
 * Tarjeta "sticker": superficie plana + borde sólido de 2px + radio 12px.
 * Sin sombras ni efectos de vidrio. `glow` resalta el borde con color.
 */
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
        glow ? { borderColor: glowColor || colors.amber } : null,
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
    borderWidth: borderWidths.sticker,
    borderCurve: 'continuous',
  },
});
