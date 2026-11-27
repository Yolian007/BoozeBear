import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { borderWidths, colors, radii, spacing, typography } from '@/theme';

interface BadgeProps {
  text: string;
  variant?: 'amber' | 'vor' | 'qem' | 'yoNunca' | 'neutral';
  icon?: string;
}

/**
 * Etiqueta "sticker": radio 12px, borde sólido de 2px,
 * uppercase con tracking, sin sombra.
 */
export default function Badge({ text, variant = 'neutral', icon }: BadgeProps) {
  return (
    <View style={[styles.badge, variantStyles[variant]]}>
      <Text style={[styles.text, textStyles[variant]]}>
        {icon ? `${icon} ` : ''}
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.sm,
    alignSelf: 'flex-start',
    borderWidth: borderWidths.sticker,
    borderCurve: 'continuous',
  },
  text: {
    ...typography.badge,
    fontSize: 12,
  },
});

const variantStyles = StyleSheet.create({
  neutral: {
    backgroundColor: colors.surfaceHighlight,
    borderColor: colors.borderLight,
  },
  amber: {
    backgroundColor: 'rgba(255, 184, 0, 0.15)',
    borderColor: colors.amber,
  },
  vor: {
    backgroundColor: 'rgba(255, 42, 85, 0.18)',
    borderColor: colors.vor.primary,
  },
  qem: {
    backgroundColor: 'rgba(139, 92, 246, 0.18)',
    borderColor: colors.qem.primary,
  },
  yoNunca: {
    backgroundColor: 'rgba(0, 230, 118, 0.15)',
    borderColor: colors.yoNunca.primary,
  },
});

const textStyles = StyleSheet.create({
  neutral: { color: colors.textSecondary },
  amber: { color: colors.amber },
  vor: { color: colors.vor.primary },
  qem: { color: colors.qem.secondary },
  yoNunca: { color: colors.yoNunca.primary },
});
