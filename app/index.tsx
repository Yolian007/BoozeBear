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
import { borderWidths, colors, radii, spacing, typography } from '@/theme';
import CategoryButtons from '@/components/game/CategoryButtons';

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
        {/* Barra superior: Identidad y Acceso Rápido al Crew */}
        <View style={styles.topBar}>
          <View style={styles.brandBadge}>
            <Text style={styles.brandEmoji}>🍻</Text>
            <Text style={styles.brandText}>BoozeBear</Text>
          </View>

          {/* Botón de Jugadores con AddUser.png */}
          <Pressable
            onPress={() => router.push('/personas')}
            accessibilityRole="button"
            accessibilityLabel="Administrar jugadores del grupo"
            style={({ pressed }) => [styles.crewButton, pressed && styles.pressed]}
          >
            <Image
              source={require('@/assets/images/bear/AddUser.png')}
              style={styles.crewIcon}
            />
            <Text style={styles.crewLabel}>
              {players.length > 0 ? `${players.length} bebedores` : '+ Jugadores'}
            </Text>
          </Pressable>
        </View>

        {/* Hero Central: El Oso BoozeBear */}
        <View style={styles.heroBox}>
          <Image
            source={require('@/assets/images/bear/BoozeBearLogo.png')}
            style={styles.heroLogo}
          />
          <View style={styles.heroTextWrap}>
            <Text style={styles.heroHeadline}>El juego que enciende la previa</Text>
            <Text style={styles.heroDescription}>
              Sin vueltas. Elige un modo, sigue las instrucciones y que nadie se
              salve de beber.
            </Text>
          </View>
        </View>

        {/* Sección de Selección de Juegos */}
        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Elige tu juego</Text>
          <Text style={styles.sectionSub}>Toca uno para arrancar la ronda 🍺</Text>
        </View>

        <CategoryButtons />

        {/* Banner Inferior: Reglas y Consejos del Oso */}
        <View style={styles.footerWrap}>
          <Pressable
            onPress={() => router.push('/informacion')}
            accessibilityRole="button"
            style={({ pressed }) => [styles.rulesBanner, pressed && styles.pressed]}
          >
            <View style={styles.rulesContent}>
              <Text style={styles.rulesTag}>📜 MANUAL DE FIESTA</Text>
              <Text style={styles.rulesTitle}>Las 4 Reglas de Oro del BoozeBear</Text>
              <Text style={styles.rulesSub}>
                Cero rencores, honestidad total y tips para sobrevivir la noche.
              </Text>
            </View>
            <View style={styles.rulesArrow}>
              <Text style={styles.arrowText}>→</Text>
            </View>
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
    gap: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surfaceElevated,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    borderRadius: radii.md,
    borderWidth: borderWidths.sticker,
    borderColor: colors.border,
    borderCurve: 'continuous',
    minHeight: 44,
  },
  brandEmoji: {
    fontSize: 20,
  },
  brandText: {
    ...typography.h3,
    fontSize: 18,
    color: colors.amber,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  crewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surfaceElevated,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    borderRadius: radii.md,
    borderWidth: borderWidths.sticker,
    borderColor: colors.amber,
    borderCurve: 'continuous',
    minHeight: 44,
  },
  crewIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  crewLabel: {
    ...typography.navLabel,
    color: colors.text,
    fontSize: 13,
    letterSpacing: 0.5,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  heroBox: {
    marginHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    borderWidth: borderWidths.sticker,
    borderColor: colors.border,
    borderCurve: 'continuous',
  },
  heroLogo: {
    width: 155,
    height: 155,
    resizeMode: 'contain',
    marginBottom: spacing.md,
  },
  heroTextWrap: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  heroHeadline: {
    ...typography.display,
    fontSize: 24,
    textAlign: 'center',
    color: colors.text,
  },
  heroDescription: {
    ...typography.body,
    fontSize: 15,
    textAlign: 'center',
    color: colors.textSecondary,
    lineHeight: 22,
    paddingHorizontal: spacing.sm,
  },
  sectionHeading: {
    paddingHorizontal: spacing.md,
    gap: 4,
  },
  sectionTitle: {
    ...typography.sectionHeadline,
    color: colors.amber,
  },
  sectionSub: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  footerWrap: {
    paddingHorizontal: spacing.md,
  },
  rulesBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    padding: spacing.md,
    borderRadius: radii.xl,
    borderWidth: borderWidths.sticker,
    borderColor: colors.borderLight,
    borderCurve: 'continuous',
    gap: spacing.md,
    minHeight: 44,
  },
  rulesContent: {
    flex: 1,
  },
  rulesTag: {
    ...typography.badge,
    color: colors.amber,
    fontSize: 11,
    marginBottom: 4,
  },
  rulesTitle: {
    ...typography.bodyBold,
    color: colors.text,
    fontSize: 16,
  },
  rulesSub: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },
  rulesArrow: {
    width: 44,
    height: 44,
    borderRadius: radii.full,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    color: '#000000',
    fontSize: 20,
    fontWeight: '900',
  },
});
