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
    borderBottomWidth: 3, // Efecto arcade / botón físico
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
    transform: [{ scale: 0.97 }, { translateY: 2 }],
    borderBottomWidth: 1,
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.4,
    borderBottomWidth: 1,
  },
  baseText: {
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0.2,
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
    boxShadow: '0 6px 18px rgba(255, 184, 0, 0.3)',
  },
  vor: {
    backgroundColor: colors.vor.primary,
    borderColor: colors.vor.dark,
    boxShadow: '0 6px 18px rgba(255, 42, 85, 0.35)',
  },
  qem: {
    backgroundColor: colors.qem.primary,
    borderColor: colors.qem.dark,
    boxShadow: '0 6px 18px rgba(139, 92, 246, 0.35)',
  },
  yoNunca: {
    backgroundColor: colors.yoNunca.primary,
    borderColor: colors.yoNunca.dark,
    boxShadow: '0 6px 18px rgba(0, 230, 118, 0.35)',
  },
  truth: {
    backgroundColor: colors.vor.truth,
    borderColor: colors.vor.truthDark,
    boxShadow: '0 6px 18px rgba(37, 99, 235, 0.35)',
  },
  dare: {
    backgroundColor: colors.vor.dare,
    borderColor: colors.vor.dareDark,
    boxShadow: '0 6px 18px rgba(255, 42, 85, 0.35)',
  },
  dark: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.border,
    borderWidth: 1.5,
    borderBottomWidth: 3,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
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
