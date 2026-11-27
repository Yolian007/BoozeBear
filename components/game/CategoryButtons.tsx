import React from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radii, spacing, typography } from '@/theme';

interface GameModeOption {
  title: string;
  tagline: string;
  route: '/verdad-o-reto' | '/quien-es-mas' | '/yo-nunca';
  themeColor: string;
  cardBg: string;
  badge: string;
  badgeBg: string;
  image: any;
}

const GAME_MODES: GameModeOption[] = [
  {
    title: 'Verdad o Reto',
    tagline: 'Confesiones sin filtro o penitencias salvajes 🔥',
    route: '/verdad-o-reto',
    themeColor: colors.vor.primary,
    cardBg: colors.vor.cardBg,
    badge: 'PICANTE & CAOS',
    badgeBg: colors.vor.primary,
    image: require('@/assets/images/bear/ImageVerdadoReto.png'),
  },
  {
    title: 'Quién es más',
    tagline: 'Apunten con el dedo... ¡el más votado bebe! 👥',
    route: '/quien-es-mas',
    themeColor: colors.qem.primary,
    cardBg: colors.qem.cardBg,
    badge: 'VOTACIÓN A MUERTE',
    badgeBg: colors.qem.primary,
    image: require('@/assets/images/bear/ImageQuienEsMas.png'),
  },
  {
    title: 'Yo nunca nunca',
    tagline: 'El clásico donde todos caen. Si lo hiciste, tomas 🍺',
    route: '/yo-nunca',
    themeColor: colors.yoNunca.primary,
    cardBg: colors.yoNunca.cardBg,
    badge: 'SECRETOS & TRAGOS',
    badgeBg: colors.yoNunca.primary,
    image: require('@/assets/images/bear/ImageYoNunca.png'),
  },
];

export default function CategoryButtons() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {GAME_MODES.map((mode) => (
        <Pressable
          key={mode.route}
          onPress={() => router.push(mode.route)}
          style={({ pressed }) => [
            styles.card,
            {
              backgroundColor: mode.cardBg,
              borderColor: mode.themeColor,
            },
            pressed && styles.cardPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Jugar ${mode.title}`}
        >
          <View style={styles.contentCol}>
            <View
              style={[
                styles.badge,
                { backgroundColor: mode.badgeBg },
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  mode.route === '/yo-nunca' ? styles.badgeTextDark : null,
                ]}
              >
                {mode.badge}
              </Text>
            </View>

            <Text style={styles.title}>{mode.title}</Text>
            <Text style={styles.tagline}>{mode.tagline}</Text>
          </View>

          <View style={styles.imageContainer}>
            <Image source={mode.image} style={styles.bearArt} />
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.xl,
    borderWidth: 2.5,
    borderCurve: 'continuous',
    minHeight: 125,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
  },
  cardPressed: {
    transform: [{ scale: 0.97 }, { translateY: 2 }],
    opacity: 0.95,
  },
  contentCol: {
    flex: 1,
    paddingRight: spacing.sm,
    justifyContent: 'center',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.full,
    alignSelf: 'flex-start',
    marginBottom: spacing.xs,
  },
  badgeText: {
    ...typography.badge,
    fontSize: 11,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  badgeTextDark: {
    color: '#000000',
  },
  title: {
    ...typography.h2,
    fontSize: 22,
    fontWeight: '900',
    color: colors.text,
    marginBottom: 4,
  },
  tagline: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  imageContainer: {
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bearArt: {
    width: 82,
    height: 82,
    resizeMode: 'contain',
  },
});
