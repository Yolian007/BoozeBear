import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store';
import { nextRound } from '@/store/gameSlice';
import { borderWidths, colors, radii, spacing, typography } from '@/theme';
import AppHeader from '@/components/ui/AppHeader';
import AppButton from '@/components/ui/AppButton';
import GlassCard from '@/components/ui/GlassCard';
import Badge from '@/components/ui/Badge';
import InfoModal from '@/components/game/InfoModal';
import qemData from '@/data/Preguntas_QuienEsMas.json';

export default function QuienEsMasScreen() {
  const dispatch = useAppDispatch();
  const { currentPenalty, roundCount } = useAppSelector((state) => state.game);

  const [currentQuestion, setCurrentQuestion] = useState<string>(
    '¿Quién es más probable que termine durmiendo abrazado a la taza del baño?'
  );
  const [showInfo, setShowInfo] = useState(false);

  const handleNextQuestion = () => {
    dispatch(nextRound());
    const list = qemData.asksQuienEsMas;
    const random = list[Math.floor(Math.random() * list.length)];
    setCurrentQuestion(random.name);
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Quién es más"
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
        {/* Banner de instrucción */}
        <View style={styles.instructionBanner}>
          <Image
            source={require('@/assets/images/bear/ImageQuienEsMas.png')}
            style={styles.bearImage}
          />
          <View style={styles.instructionTextContainer}>
            <Badge text="👥 VOTACIÓN A CIEGAS" variant="qem" />
            <Text style={styles.instructionTitle}>Apunten con el dedo a las 3...</Text>
            <Text style={styles.instructionSubtitle}>
              Cuenten hasta 3 y señalen sin miedo. ¡El más votado toma el trago!
            </Text>
          </View>
        </View>

        {/* Tarjeta de Pregunta */}
        <GlassCard style={styles.questionCard} glow glowColor={colors.qem.primary}>
          <Text style={styles.questionCategory}>Pregunta de la ronda:</Text>
          <Text style={styles.questionText}>{currentQuestion}</Text>

          {/* Indicador de trago / castigo */}
          <View style={styles.penaltyRow}>
            <Text style={styles.penaltyIcon}>🍺</Text>
            <View>
              <Text style={styles.penaltyTitle}>Castigo para el más votado:</Text>
              <Text style={styles.penaltyText}>{currentPenalty}</Text>
            </View>
          </View>
        </GlassCard>

        {/* Botón Siguiente Pregunta */}
        <AppButton
          variant="qem"
          size="lg"
          onPress={handleNextQuestion}
          style={styles.nextBtn}
        >
          Siguiente Pregunta ›
        </AppButton>
      </ScrollView>

      {/* Modal de información y reglas */}
      <InfoModal
        visible={showInfo}
        onClose={() => setShowInfo(false)}
        title="¿Cómo jugar Quién es más?"
        text="Se lee la pregunta en voz alta. Todos cuentan '1, 2, 3' y señalan con el dedo a la persona del grupo que mejor encaje con la descripción. ¡Quien tenga más dedos apuntándole debe beber!"
        tips={[
          'No vale señalarse a uno mismo.',
          'Si hay un empate claro entre dos personas, ambas beben.',
          'Cero resentimientos: lo que el grupo vota es ley.',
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
  instructionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radii.xl,
    borderWidth: borderWidths.sticker,
    borderColor: colors.border,
    borderCurve: 'continuous',
    gap: spacing.md,
  },
  bearImage: {
    width: 75,
    height: 75,
    resizeMode: 'contain',
  },
  instructionTextContainer: {
    flex: 1,
    gap: 4,
  },
  instructionTitle: {
    ...typography.bodyBold,
    color: colors.text,
    fontSize: 16,
    marginTop: 2,
  },
  instructionSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  questionCard: {
    minHeight: 220,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  questionCategory: {
    ...typography.navLabel,
    fontSize: 12,
    letterSpacing: 0.8,
    color: colors.qem.secondary,
    marginBottom: spacing.sm,
  },
  questionText: {
    ...typography.h2,
    fontSize: 24,
    lineHeight: 32,
    textAlign: 'center',
    color: colors.text,
    fontWeight: '800',
  },
  penaltyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xl,
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: radii.md,
    borderWidth: borderWidths.sticker,
    borderColor: 'rgba(139, 92, 246, 0.4)',
    gap: spacing.sm,
  },
  penaltyIcon: {
    fontSize: 20,
  },
  penaltyTitle: {
    ...typography.caption,
    color: colors.qem.secondary,
    fontSize: 11,
    fontWeight: '600',
  },
  penaltyText: {
    ...typography.bodyBold,
    color: '#FFFFFF',
    fontSize: 15,
  },
  nextBtn: {
    width: '100%',
    marginTop: spacing.xs,
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
});
