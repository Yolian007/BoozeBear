import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/store';
import { nextPlayer } from '@/store/playersSlice';
import { nextRound } from '@/store/gameSlice';
import { borderWidths, colors, radii, spacing, typography } from '@/theme';
import AppHeader from '@/components/ui/AppHeader';
import AppButton from '@/components/ui/AppButton';
import GlassCard from '@/components/ui/GlassCard';
import Badge from '@/components/ui/Badge';
import InfoModal from '@/components/game/InfoModal';
import vorData from '@/data/Preguntas_VoR.json';

export default function VerdadORetoScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { players, currentIndex } = useAppSelector((state) => state.players);
  const { currentPenalty, roundCount } = useAppSelector((state) => state.game);

  const [currentPrompt, setCurrentPrompt] = useState<string>(
    'Elige Verdad o Reto para que el BoozeBear dicte tu destino 🔥'
  );
  const [promptType, setPromptType] = useState<'none' | 'truth' | 'dare'>('none');
  const [showInfo, setShowInfo] = useState(false);

  const currentPlayer = players[currentIndex] ?? 'El que tenga el vaso más lleno';
  const nextPlayerName =
    players.length > 1 ? players[(currentIndex + 1) % players.length] : null;

  const handlePickTruth = () => {
    const list = vorData.asksVerdad;
    const random = list[Math.floor(Math.random() * list.length)];
    setCurrentPrompt(random.name);
    setPromptType('truth');
  };

  const handlePickDare = () => {
    const list = vorData.asksReto;
    const random = list[Math.floor(Math.random() * list.length)];
    setCurrentPrompt(random.name);
    setPromptType('dare');
  };

  const handleNextTurn = () => {
    dispatch(nextPlayer());
    dispatch(nextRound());
    setPromptType('none');
    setCurrentPrompt('¡Turno nuevo! Elige qué vas a enfrentar:');
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Verdad o Reto"
        subtitle={`Ronda #${roundCount}`}
        rightAction={
          <Pressable
            onPress={() => setShowInfo(true)}
            style={({ pressed }) => [styles.infoBtn, pressed && styles.pressed]}
            accessibilityLabel="Información y reglas"
          >
            <Text style={styles.infoBtnText}>¿?</Text>
          </Pressable>
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner de Jugador de Turno */}
        <View style={styles.turnCard}>
          <View style={styles.turnHeader}>
            <Badge
              text={promptType === 'truth' ? '🔥 VERDAD' : promptType === 'dare' ? '⚡ RETO' : '🎲 EN ESPERA'}
              variant="vor"
            />
            {nextPlayerName ? (
              <Text style={styles.nextPlayerText}>
                Siguiente: <Text style={styles.nextPlayerHighlight}>{nextPlayerName}</Text>
              </Text>
            ) : null}
          </View>

          <View style={styles.playerFocusRow}>
            <Image
              source={require('@/assets/images/bear/ImageVerdadoReto.png')}
              style={styles.bearAvatar}
            />
            <View style={styles.playerInfo}>
              <Text style={styles.playerLabel}>Le toca a:</Text>
              <Text style={styles.playerName}>{currentPlayer}</Text>
            </View>
          </View>
        </View>

        {/* Tarjeta de Pregunta / Reto */}
        <GlassCard
          style={styles.questionCard}
          glow={promptType !== 'none'}
          glowColor={promptType === 'truth' ? colors.vor.truth : promptType === 'dare' ? colors.vor.dare : undefined}
        >
          <Text style={styles.questionText}>{currentPrompt}</Text>

          {/* Castigo si no responde / se raja */}
          <View style={styles.penaltyBox}>
            <Text style={styles.penaltyLabel}>Si te rajas o no cumples:</Text>
            <Text style={styles.penaltyValue}>{currentPenalty}</Text>
          </View>
        </GlassCard>

        {/* Botones de Selección Verdad o Reto */}
        <View style={styles.actionSection}>
          <View style={styles.choiceRow}>
            <AppButton
              variant="truth"
              size="lg"
              onPress={handlePickTruth}
              style={[styles.choiceBtn, styles.truthBtn]}
            >
              🔥 Verdad
            </AppButton>

            <AppButton
              variant="dare"
              size="lg"
              onPress={handlePickDare}
              style={[styles.choiceBtn, styles.dareBtn]}
            >
              ⚡ Reto
            </AppButton>
          </View>

          {/* Botón para pasar al siguiente turno */}
          {promptType !== 'none' ? (
            <AppButton
              variant="amber"
              size="lg"
              onPress={handleNextTurn}
              style={styles.nextTurnBtn}
            >
              ¡Cumplido! Siguiente turno ›
            </AppButton>
          ) : null}
        </View>

        {/* Acceso a modificar jugadores si están jugando pocos */}
        {players.length <= 1 ? (
          <Pressable
            onPress={() => router.push('/personas')}
            style={({ pressed }) => [styles.addPlayersHint, pressed && styles.pressed]}
          >
            <Text style={styles.addPlayersHintText}>
              💡 ¿Están jugando más amigos? Toca aquí para agregarlos al grupo.
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>

      {/* Modal de información y reglas */}
      <InfoModal
        visible={showInfo}
        onClose={() => setShowInfo(false)}
        title="¿Cómo jugar Verdad o Reto?"
        text="A quien le toque el turno debe elegir si confiesa una Verdad o realiza un Reto. Si se niega, se acobarda o miente, ¡debe pagar la penalidad de tragos indicada en pantalla!"
        tips={[
          'Las verdades deben responderse con honestidad total (el oso sabe si mientes).',
          'Los retos no deben poner en peligro físico a nadie.',
          'Si alguien se niega al reto, bebe el doble del castigo estipulado.',
        ]}
      />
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
  infoBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borderWidths.sticker,
    borderColor: colors.border,
    borderCurve: 'continuous',
  },
  infoBtnText: {
    color: colors.amber,
    fontSize: 18,
    fontWeight: '800',
  },
  turnCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.md,
    borderWidth: borderWidths.sticker,
    borderColor: colors.border,
    borderCurve: 'continuous',
  },
  turnHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  nextPlayerText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  nextPlayerHighlight: {
    color: colors.amber,
    fontWeight: '700',
  },
  playerFocusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  bearAvatar: {
    width: 64,
    height: 64,
    resizeMode: 'contain',
  },
  playerInfo: {
    flex: 1,
  },
  playerLabel: {
    ...typography.navLabel,
    fontSize: 12,
    letterSpacing: 0.6,
    color: colors.textSecondary,
  },
  playerName: {
    ...typography.h2,
    color: colors.text,
    fontSize: 24,
  },
  questionCard: {
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  questionText: {
    ...typography.h3,
    fontSize: 22,
    lineHeight: 30,
    textAlign: 'center',
    color: colors.text,
    fontWeight: '700',
  },
  penaltyBox: {
    marginTop: spacing.lg,
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: radii.md,
    borderWidth: borderWidths.sticker,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    alignItems: 'center',
  },
  penaltyLabel: {
    ...typography.caption,
    color: '#F87171',
    fontSize: 11,
    fontWeight: '600',
  },
  penaltyValue: {
    ...typography.bodyBold,
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 2,
  },
  actionSection: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  choiceRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  choiceBtn: {
    flex: 1,
  },
  truthBtn: {
    backgroundColor: colors.vor.truth,
  },
  dareBtn: {
    backgroundColor: colors.vor.dare,
  },
  nextTurnBtn: {
    width: '100%',
  },
  addPlayersHint: {
    backgroundColor: colors.surfaceElevated,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: borderWidths.sticker,
    borderColor: colors.border,
    borderCurve: 'continuous',
    alignItems: 'center',
    marginTop: spacing.sm,
    minHeight: 44,
    justifyContent: 'center',
  },
  addPlayersHintText: {
    ...typography.caption,
    color: colors.amberLight,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
});
