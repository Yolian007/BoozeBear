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
import { borderWidths, colors, radii, spacing } from '@/theme';

export type ButtonVariant = 'amber' | 'vor' | 'qem' | 'yoNunca' | 'truth' | 'dare' | 'dark' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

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

/**
 * Botón "sticker": relleno plano + borde sólido de 2px + radio 12px,
 * sin sombras. Tipografía uppercase 800 con tracking.
 */
export default function AppButton({
  onPress,
  children,
  variant = 'amber',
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
        variantContainerStyles[variant],
        sizeContainerStyles[size],
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.contentRow}>
        {leftIcon ? <View style={styles.iconMarginRight}>{leftIcon}</View> : null}
        {typeof children === 'string' ? (
          <Text style={[styles.baseText, variantTextStyles[variant], sizeTextStyles[size], textStyle]}>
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
    borderCurve: 'continuous',
    borderWidth: borderWidths.sticker,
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
    transform: [{ scale: 0.97 }, { translateY: 1 }],
    opacity: 0.92,
  },
  disabled: {
    opacity: 0.4,
  },
  baseText: {
    fontWeight: '800',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 0.6, // 0.0530em
  },
});

const sizeContainerStyles = StyleSheet.create({
  sm: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 44,
  },
  md: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    minHeight: 52,
  },
  lg: {
    paddingVertical: 18,
    paddingHorizontal: 26,
    minHeight: 60,
  },
  xl: {
    paddingVertical: 20,
    paddingHorizontal: 30,
    minHeight: 68,
    borderRadius: radii.lg,
  },
});

const sizeTextStyles = StyleSheet.create({
  sm: { fontSize: 14 },
  md: { fontSize: 16 },
  lg: { fontSize: 18 },
  xl: { fontSize: 20 },
});

const variantContainerStyles = StyleSheet.create({
  amber: {
    backgroundColor: colors.amber,
    borderColor: colors.amberDark,
  },
  vor: {
    backgroundColor: colors.vor.primary,
    borderColor: colors.vor.dark,
  },
  qem: {
    backgroundColor: colors.qem.primary,
    borderColor: colors.qem.dark,
  },
  yoNunca: {
    backgroundColor: colors.yoNunca.primary,
    borderColor: colors.yoNunca.dark,
  },
  truth: {
    backgroundColor: colors.vor.truth,
    borderColor: colors.vor.truthDark,
  },
  dare: {
    backgroundColor: colors.vor.dare,
    borderColor: colors.vor.dareDark,
  },
  dark: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.border,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: colors.borderLight,
  },
});

const variantTextStyles = StyleSheet.create({
  amber: { color: '#000000' },
  vor: { color: '#FFFFFF' },
  qem: { color: '#FFFFFF' },
  yoNunca: { color: '#000000' },
  truth: { color: '#FFFFFF' },
  dare: { color: '#FFFFFF' },
  dark: { color: colors.text },
  ghost: { color: colors.textSecondary },
});
