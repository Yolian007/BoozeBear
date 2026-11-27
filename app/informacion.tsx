import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors, radii, spacing, typography } from '@/theme';
import AppHeader from '@/components/ui/AppHeader';
import AppButton from '@/components/ui/AppButton';
import GlassCard from '@/components/ui/GlassCard';
import Badge from '@/components/ui/Badge';

export default function InformacionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <AppHeader title="Reglas y Filosofía" subtitle="Guía oficial de fiesta" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 24) + spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero con BoozeBearLogo */}
        <View style={styles.heroSection}>
          <Image
            source={require('@/assets/images/bear/BoozeBearLogo.png')}
            style={styles.heroImage}
          />
          <Badge text="FILOSOFÍA BOOZEBEAR" variant="amber" icon="🐻" />
          <Text style={styles.heroTitle}>Aquí venimos a pasarla bien</Text>
          <Text style={styles.heroDesc}>
            BoozeBear nació para matar el silencio en las previas, juntadas y
            fiestas con amigos. Sin rodeos, con buena onda y tragos de por medio.
          </Text>
        </View>

        {/* Las 4 Reglas de Oro */}
        <Text style={styles.sectionHeading}>📜 Las 4 Reglas de Oro</Text>

        <GlassCard style={styles.ruleCard}>
          <Text style={styles.ruleNumber}>01</Text>
          <View style={styles.ruleContent}>
            <Text style={styles.ruleTitle}>Lo que pasa en el juego se queda en el juego</Text>
            <Text style={styles.ruleText}>
              Cero rencores al día siguiente. Las verdades, votos y retos son parte
              de la dinámica de fiesta.
            </Text>
          </View>
        </GlassCard>

        <GlassCard style={styles.ruleCard}>
          <Text style={styles.ruleNumber}>02</Text>
          <View style={styles.ruleContent}>
            <Text style={styles.ruleTitle}>Sinceridad absoluta ante el Oso</Text>
            <Text style={styles.ruleText}>
              Si vas a mentir en una verdad o en un Yo Nunca, te estás mintiendo a ti
              mismo. ¡El oso te vigila!
            </Text>
          </View>
        </GlassCard>

        <GlassCard style={styles.ruleCard}>
          <Text style={styles.ruleNumber}>03</Text>
          <View style={styles.ruleContent}>
            <Text style={styles.ruleTitle}>No presiones más allá del límite</Text>
            <Text style={styles.ruleText}>
              Si alguien de verdad no quiere hacer un reto o beber más, se respeta.
              Se puede cambiar el trago por agua o un castigo cómico.
            </Text>
          </View>
        </GlassCard>

        <GlassCard style={styles.ruleCard}>
          <Text style={styles.ruleNumber}>04</Text>
          <View style={styles.ruleContent}>
            <Text style={styles.ruleTitle}>Toma agüita entre rondas 💧</Text>
            <Text style={styles.ruleText}>
              El guayabo o la resaca de mañana depende de cuánta agua tomes hoy. Un
              buen bebedor sabe hidratarse.
            </Text>
          </View>
        </GlassCard>

        {/* Botón para volver a jugar */}
        <AppButton
          variant="amber"
          size="lg"
          onPress={() => router.back()}
          style={styles.backButton}
        >
          ¡Listo, vamos a jugar! 🍻
        </AppButton>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  heroSection: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    borderCurve: 'continuous',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
    gap: spacing.xs,
  },
  heroImage: {
    width: 130,
    height: 130,
    resizeMode: 'contain',
    marginBottom: spacing.xs,
  },
  heroTitle: {
    ...typography.h2,
    textAlign: 'center',
    color: colors.text,
    fontSize: 22,
    marginTop: spacing.xs,
  },
  heroDesc: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: spacing.sm,
  },
  sectionHeading: {
    ...typography.h3,
    color: colors.text,
    fontSize: 18,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  ruleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
  },
  ruleNumber: {
    ...typography.h2,
    color: colors.amber,
    fontSize: 22,
    fontWeight: '900',
  },
  ruleContent: {
    flex: 1,
  },
  ruleTitle: {
    ...typography.bodyBold,
    color: colors.text,
    fontSize: 15,
    marginBottom: 4,
  },
  ruleText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  backButton: {
    width: '100%',
    marginTop: spacing.sm,
  },
});
