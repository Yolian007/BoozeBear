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
import yoNuncaData from '@/data/Preguntas_YoNunca.json';

export default function YoNuncaScreen() {
  const dispatch = useAppDispatch();
  const { currentPenalty, roundCount } = useAppSelector((state) => state.game);

  const [currentPrompt, setCurrentPrompt] = useState<string>(
    'Yo nunca he enviado un mensaje atrevido a la persona equivocada.'
  );
  const [showInfo, setShowInfo] = useState(false);

  const handleNextPrompt = () => {
    dispatch(nextRound());
    const list = yoNuncaData.AsksYoNunca;
    const random = list[Math.floor(Math.random() * list.length)];
    setCurrentPrompt(random.name);
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Yo nunca nunca"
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
        {/* Banner de instrucción con Oso Yo Nunca */}
        <View style={styles.instructionBanner}>
          <Image
            source={require('@/assets/images/bear/ImageYoNunca.png')}
            style={styles.bearImage}
          />
          <View style={styles.instructionTextContainer}>
            <Badge text="🍺 EL CLÁSICO DE FIESTA" variant="yoNunca" />
            <Text style={styles.instructionTitle}>El que lo hizo, toma 🍻</Text>
            <Text style={styles.instructionSubtitle}>
              Si alguna vez en tu vida hiciste lo que dice la tarjeta, ¡bebes sin excusas!
            </Text>
          </View>
        </View>

        {/* Tarjeta de Pregunta */}
        <GlassCard style={styles.questionCard} glow glowColor={colors.yoNunca.primary}>
          <View style={styles.headerTag}>
            <Text style={styles.headerTagText}>YO NUNCA HE...</Text>
          </View>

          <Text style={styles.questionText}>
            {currentPrompt.replace(/^yo nunca (he )?/i, '... ')}
          </Text>

          {/* Box de castigo */}
          <View style={styles.penaltyBox}>
            <Text style={styles.penaltyEmoji}>👇</Text>
            <View>
              <Text style={styles.penaltyTitle}>¿Culpable? Tu castigo:</Text>
              <Text style={styles.penaltyValue}>{currentPenalty}</Text>
            </View>
          </View>
        </GlassCard>

        {/* Botón Siguiente Ronda */}
        <AppButton
          variant="yoNunca"
          size="lg"
          onPress={handleNextPrompt}
          style={styles.nextBtn}
        >
          Siguiente Yo Nunca ›
        </AppButton>
      </ScrollView>

      {/* Modal de información y reglas */}
      <InfoModal
        visible={showInfo}
        onClose={() => setShowInfo(false)}
        title="¿Cómo jugar Yo nunca nunca?"
        text="Se lee la frase en voz alta. Cada persona del grupo que SÍ haya hecho la acción mencionada en algún momento de su vida, debe beber el trago estipulado. Si nadie bebe, ¡la persona que leyó la frase bebe doble por aburrido!"
        tips={[
          'La sinceridad es obligatoria. No vale hacerse el santo.',
          'Si todos beben excepto una persona, esa persona debe explicar por qué es tan sana.',
          'Puedes empezar con 5 dedos arriba: cada vez que bebas bajas un dedo. El primero en quedarse sin dedos paga penitencia.',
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
  headerTag: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.sm,
    borderWidth: borderWidths.sticker,
    borderColor: 'rgba(16, 185, 129, 0.35)',
    marginBottom: spacing.md,
  },
  headerTagText: {
    ...typography.badge,
    color: colors.yoNunca.secondary,
  },
  questionText: {
    ...typography.h2,
    fontSize: 24,
    lineHeight: 32,
    textAlign: 'center',
    color: colors.text,
    fontWeight: '800',
  },
  penaltyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xl,
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: radii.md,
    borderWidth: borderWidths.sticker,
    borderColor: 'rgba(245, 158, 11, 0.35)',
    gap: spacing.sm,
  },
  penaltyEmoji: {
    fontSize: 20,
  },
  penaltyTitle: {
    ...typography.caption,
    color: colors.amberLight,
    fontSize: 11,
    fontWeight: '600',
  },
  penaltyValue: {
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
