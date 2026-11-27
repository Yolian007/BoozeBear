import React from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { colors, radii, spacing, typography } from '@/theme';

interface GameModeOption {
  title: string;
  subtitle: string;
  route: '/verdad-o-reto' | '/quien-es-mas' | '/yo-nunca';
  gradient: readonly [string, string, ...string[]];
  image: any;
  badge: string;
}

const GAME_MODES: GameModeOption[] = [
  {
    title: 'Verdad o Reto',
    subtitle: 'Confiesa secretos picantes o cumple retos sin rajarte 🔥',
    route: '/verdad-o-reto',
    gradient: colors.vor.gradient,
    image: require('@/assets/images/bear/ImageVerdadoReto.png'),
    badge: '🔥 El más picante',
  },
  {
    title: 'Quién es más',
    subtitle: 'Apunten con el dedo sin piedad... ¡el más votado bebe! 👥',
    route: '/quien-es-mas',
    gradient: colors.qem.gradient,
    image: require('@/assets/images/bear/ImageQuienEsMas.png'),
    badge: '👥 Cero códigos',
  },
  {
    title: 'Yo nunca nunca',
    subtitle: 'El clásico de siempre: si lo hiciste en tu vida, ¡bebes! 🍻',
    route: '/yo-nunca',
    gradient: colors.yoNunca.gradient,
    image: require('@/assets/images/bear/ImageYoNunca.png'),
    badge: '🍺 Trago seguro',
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
          style={({ pressed }) => [styles.cardPressable, pressed && styles.cardPressed]}
          accessibilityRole="button"
          accessibilityLabel={mode.title}
        >
          <LinearGradient
            colors={mode.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientCard}
          >
            <View style={styles.cardContent}>
              <View style={styles.badgeRow}>
                <Text style={styles.badgeText}>{mode.badge}</Text>
              </View>
              <Text style={styles.title}>{mode.title}</Text>
              <Text style={styles.subtitle}>{mode.subtitle}</Text>
            </View>

            <View style={styles.imageWrapper}>
              <Image source={mode.image} style={styles.bearImage} />
            </View>
          </LinearGradient>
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
  cardPressable: {
    borderRadius: radii.xl,
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
    borderCurve: 'continuous',
  },
  cardPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.92,
  },
  gradientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 120,
    borderRadius: radii.xl,
  },
  cardContent: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  badgeRow: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.full,
    alignSelf: 'flex-start',
    marginBottom: spacing.xs,
  },
  badgeText: {
    ...typography.badge,
    color: '#FFFFFF',
    fontSize: 11,
  },
  title: {
    ...typography.h3,
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    ...typography.caption,
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 13,
    lineHeight: 17,
  },
  imageWrapper: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bearImage: {
    width: 78,
    height: 78,
    resizeMode: 'contain',
  },
});
