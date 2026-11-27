import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radii, spacing, typography } from '@/theme';

interface BadgeProps {
  text: string;
  variant?: 'amber' | 'vor' | 'qem' | 'yoNunca' | 'neutral';
  icon?: string;
}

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
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.full,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderCurve: 'continuous',
  },
  text: {
    ...typography.badge,
    fontSize: 12,
  },
});

const variantStyles = StyleSheet.create({
  neutral: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  amber: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderColor: 'rgba(245, 158, 11, 0.4)',
  },
  vor: {
    backgroundColor: 'rgba(255, 71, 87, 0.15)',
    borderColor: 'rgba(255, 71, 87, 0.4)',
  },
  qem: {
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    borderColor: 'rgba(139, 92, 246, 0.4)',
  },
  yoNunca: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
});

const textStyles = StyleSheet.create({
  neutral: { color: colors.textSecondary },
  amber: { color: colors.amberLight },
  vor: { color: colors.vor.primary },
  qem: { color: colors.qem.secondary },
  yoNunca: { color: colors.yoNunca.secondary },
});
