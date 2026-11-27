import React from 'react';
import { View, Modal, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors, radii, spacing, typography } from '@/theme';
import AppButton from '@/components/ui/AppButton';

interface InfoModalProps {
  title?: string;
  text: string;
  visible: boolean;
  onClose: () => void;
  tips?: string[];
}

export default function InfoModal({
  title = '¿Cómo se juega?',
  text,
  visible,
  onClose,
  tips,
}: InfoModalProps) {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header del Modal */}
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Pressable
              onPress={onClose}
              accessibilityLabel="Cerrar modal"
              accessibilityRole="button"
              style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}
            >
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
            <View style={styles.ruleBox}>
              <Text style={styles.ruleBadge}>⚡ REGLA DE ORO</Text>
              <Text style={styles.text}>{text}</Text>
            </View>

            {tips && tips.length > 0 ? (
              <View style={styles.tipsSection}>
                <Text style={styles.tipsTitle}>💡 Consejos del BoozeBear:</Text>
                {tips.map((tip, idx) => (
                  <View key={idx} style={styles.tipRow}>
                    <Text style={styles.tipBullet}>🍻</Text>
                    <Text style={styles.tipText}>{tip}</Text>
                  </View>
                ))}
              </View>
            ) : null}
          </ScrollView>

          {/* Footer del Modal */}
          <View style={styles.footer}>
            <AppButton variant="amber" size="md" onPress={onClose} style={styles.fullWidth}>
              ¡Entendido, a chupar! 🍻
            </AppButton>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  container: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '80%',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    ...typography.h3,
    color: colors.text,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  closeText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '700',
  },
  body: {
    paddingHorizontal: spacing.lg,
  },
  bodyContent: {
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  ruleBox: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radii.md,
    padding: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.amber,
  },
  ruleBadge: {
    ...typography.badge,
    color: colors.amber,
    marginBottom: spacing.xs,
  },
  text: {
    ...typography.body,
    color: colors.text,
    lineHeight: 22,
  },
  tipsSection: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  tipsTitle: {
    ...typography.bodyBold,
    color: colors.amberLight,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  tipBullet: {
    fontSize: 14,
    marginTop: 2,
  },
  tipText: {
    ...typography.caption,
    color: colors.textSecondary,
    flex: 1,
    lineHeight: 18,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  fullWidth: {
    width: '100%',
  },
});
