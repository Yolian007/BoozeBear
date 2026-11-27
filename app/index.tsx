import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppSelector } from '@/store';
import { colors, radii, spacing, typography } from '@/theme';
import CategoryButtons from '@/components/game/CategoryButtons';
import Badge from '@/components/ui/Badge';

export default function HomeScreen() {
  const router = useRouter();
  const players = useAppSelector((state) => state.players.players);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Barra superior con Crew / Jugadores */}
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <Text style={styles.brandEmoji}>🍻</Text>
            <View>
              <Text style={styles.brandName}>BoozeBear</Text>
              <Text style={styles.brandTagline}>Tu compa de fiesta definitivo</Text>
            </View>
          </View>

          {/* Botón para abrir la pantalla de jugadores */}
          <Pressable
            onPress={() => router.push('/personas')}
            accessibilityRole="button"
            accessibilityLabel="Gestionar jugadores"
            style={({ pressed }) => [styles.crewButton, pressed && styles.pressed]}
          >
            <Image
              source={require('@/assets/images/bear/AddUser.png')}
              style={styles.crewIcon}
            />
            <View style={styles.crewCountBadge}>
              <Text style={styles.crewCountText}>{players.length}</Text>
            </View>
          </Pressable>
        </View>

        {/* Hero Banner con el Oso Principal */}
        <View style={styles.heroCard}>
          <Image
            source={require('@/assets/images/bear/BoozeBearLogo.png')}
            style={styles.heroLogo}
          />
          <View style={styles.heroTextContainer}>
            <Badge text="¡HOY SE BEBE!" variant="amber" icon="🔥" />
            <Text style={styles.heroTitle}>¿Listos para romper el hielo?</Text>
            <Text style={styles.heroSubtitle}>
              {players.length > 0
                ? `${players.length} compas listos para el descontrol. ¡Elige un juego!`
                : 'Agrega a tu grupo de amigos o juega en modo libre.'}
            </Text>
          </View>
        </View>

        {/* Sección de Modos de Juego */}
        <View style={styles.modesHeader}>
          <Text style={styles.sectionTitle}>Modos de Juego</Text>
          <Text style={styles.sectionSubtitle}>Selecciona el nivel de peligro 🍺</Text>
        </View>

        <CategoryButtons />

        {/* Acceso a Información y Reglas */}
        <View style={styles.footerSection}>
          <Pressable
            onPress={() => router.push('/informacion')}
            accessibilityRole="button"
            style={({ pressed }) => [styles.infoBanner, pressed && styles.pressed]}
          >
            <Text style={styles.infoEmoji}>🐻📖</Text>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Reglas de Oro del BoozeBear</Text>
              <Text style={styles.infoDesc}>Aprende a jugar, penalidades y tips de fiesta</Text>
            </View>
            <Text style={styles.infoArrow}>›</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandEmoji: {
    fontSize: 28,
  },
  brandName: {
    ...typography.h3,
    fontSize: 20,
    color: colors.text,
    fontWeight: '800',
  },
  brandTagline: {
    ...typography.caption,
    color: colors.amber,
    fontWeight: '600',
  },
  crewButton: {
    position: 'relative',
    width: 48,
    height: 48,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.amber,
    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.2)',
  },
  crewIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  crewCountBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.vor.primary,
    borderRadius: radii.full,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: colors.background,
  },
  crewCountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  heroCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderCurve: 'continuous',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)',
  },
  heroLogo: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
    marginBottom: spacing.md,
  },
  heroTextContainer: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  heroTitle: {
    ...typography.h2,
    textAlign: 'center',
    color: colors.text,
    fontSize: 22,
    marginTop: spacing.xs,
  },
  heroSubtitle: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 14,
    paddingHorizontal: spacing.sm,
  },
  modesHeader: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    fontSize: 20,
  },
  sectionSubtitle: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  footerSection: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    padding: spacing.md,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderCurve: 'continuous',
  },
  infoEmoji: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    ...typography.bodyBold,
    color: colors.text,
    fontSize: 15,
  },
  infoDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  infoArrow: {
    fontSize: 22,
    color: colors.amber,
    fontWeight: '700',
    marginLeft: spacing.sm,
  },
});
