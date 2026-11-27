import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
  View,
} from 'react-native';
import { colors, radii, spacing, typography } from '@/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'amber' | 'glass' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface AppButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export default function AppButton({
  onPress,
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style,
  textStyle,
  leftIcon,
  rightIcon,
}: AppButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        sizeStyles[size],
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.contentRow}>
        {leftIcon ? <View style={styles.iconMarginRight}>{leftIcon}</View> : null}
        {typeof children === 'string' ? (
          <Text style={[styles.baseText, textVariantStyles[variant], textStyle]}>
            {children}
          </Text>
        ) : (
          children
        )}
        {rightIcon ? <View style={styles.iconMarginLeft}>{rightIcon}</View> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44, // Touch target mínimo
    borderCurve: 'continuous',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconMarginRight: {
    marginRight: spacing.sm,
  },
  iconMarginLeft: {
    marginLeft: spacing.sm,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.45,
  },
  primary: {
    backgroundColor: colors.vor.primary,
  },
  secondary: {
    backgroundColor: colors.qem.primary,
  },
  amber: {
    backgroundColor: colors.amber,
  },
  danger: {
    backgroundColor: colors.danger,
  },
  glass: {
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  baseText: {
    fontWeight: '700',
    textAlign: 'center',
  },
});

const sizeStyles = StyleSheet.create({
  sm: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: radii.sm,
    minHeight: 44,
  },
  md: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: radii.md,
    minHeight: 48,
  },
  lg: {
    paddingVertical: 18,
    paddingHorizontal: 28,
    borderRadius: radii.lg,
    minHeight: 56,
  },
});

const textVariantStyles = StyleSheet.create({
  primary: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  secondary: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  amber: {
    color: '#0B0D14',
    fontSize: 16,
    fontWeight: '800',
  },
  danger: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  glass: {
    color: colors.text,
    fontSize: 15,
  },
  ghost: {
    color: colors.textSecondary,
    fontSize: 15,
  },
});
