import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Pressable,
  Image,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  addPlayer,
  removePlayer,
  clearPlayers,
  shufflePlayers,
} from '@/store/playersSlice';
import { borderWidths, colors, radii, spacing, typography } from '@/theme';
import AppHeader from '@/components/ui/AppHeader';
import AppButton from '@/components/ui/AppButton';

const PRESET_CREW = ['Carlos', 'Sofía', 'Mateo', 'Valen', 'Lucas', 'Camila'];

export default function PersonasScreen() {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const players = useAppSelector((state) => state.players.players);
  const [name, setName] = useState('');

  const handleAddPlayer = () => {
    if (name.trim()) {
      dispatch(addPlayer(name.trim()));
      setName('');
    }
  };

  const handleAddPreset = (presetName: string) => {
    dispatch(addPlayer(presetName));
  };

  const handleClearAll = () => {
    if (players.length === 0) return;
    Alert.alert(
      'Vaciar grupo',
      '¿Seguro que quieres borrar a todos los jugadores?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sí, borrar',
          style: 'destructive',
          onPress: () => dispatch(clearPlayers()),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="El Grupo de Fiesta"
        subtitle={`${players.length} bebedores registrados`}
        rightAction={
          players.length > 0 ? (
            <Pressable
              onPress={handleClearAll}
              style={({ pressed }) => [styles.clearBtn, pressed && styles.pressed]}
              accessibilityLabel="Vaciar jugadores"
              accessibilityRole="button"
            >
              <Text style={styles.clearBtnText}>Vaciar</Text>
            </Pressable>
          ) : null
        }
      />

      <View style={styles.content}>
        {/* Input para nuevo jugador */}
        <View style={styles.inputCard}>
          <View style={styles.inputRow}>
            <Image
              source={require('@/assets/images/bear/AddUser.png')}
              style={styles.inputBearIcon}
            />
            <TextInput
              placeholder="Nombre del bebedor..."
              placeholderTextColor={colors.textMuted}
              value={name}
              onChangeText={setName}
              onSubmitEditing={handleAddPlayer}
              returnKeyType="done"
              style={styles.textInput}
            />
            <AppButton
              variant="amber"
              size="sm"
              onPress={handleAddPlayer}
              disabled={!name.trim()}
              style={styles.addBtn}
            >
              + Añadir
            </AppButton>
          </View>

          {/* Sugerencias rápidas si hay pocos jugadores */}
          {players.length < 4 ? (
            <View style={styles.presetSection}>
              <Text style={styles.presetTitle}>Sugerencias rápidas:</Text>
              <View style={styles.presetRow}>
                {PRESET_CREW.filter((p) => !players.includes(p))
                  .slice(0, 4)
                  .map((preset) => (
                    <Pressable
                      key={preset}
                      onPress={() => handleAddPreset(preset)}
                      style={({ pressed }) => [
                        styles.presetChip,
                        pressed && styles.pressed,
                      ]}
                      accessibilityRole="button"
                    >
                      <Text style={styles.presetChipText}>+ {preset}</Text>
                    </Pressable>
                  ))}
              </View>
            </View>
          ) : null}
        </View>

        {/* Acciones de grupo */}
        {players.length > 1 ? (
          <View style={styles.actionsBar}>
            <Pressable
              onPress={() => dispatch(shufflePlayers())}
              style={({ pressed }) => [styles.shuffleBtn, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <Text style={styles.shuffleBtnText}>🔀 Mezclar orden de turnos</Text>
            </Pressable>
          </View>
        ) : null}

        {/* Lista de jugadores */}
        <FlatList
          data={players}
          keyExtractor={(item, index) => `${item}-${index}`}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: Math.max(insets.bottom, 24) + spacing.xl },
          ]}
          renderItem={({ item, index }) => (
            <View style={styles.playerCard}>
              <View style={styles.playerInfo}>
                <View style={styles.playerIndex}>
                  <Text style={styles.playerIndexText}>{index + 1}</Text>
                </View>
                <Text style={styles.playerName}>{item}</Text>
              </View>

              <Pressable
                onPress={() => dispatch(removePlayer(item))}
                accessibilityLabel={`Eliminar ${item}`}
                accessibilityRole="button"
                style={({ pressed }) => [styles.removeBtn, pressed && styles.pressed]}
              >
                <Text style={styles.removeBtnText}>✕</Text>
              </Pressable>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Image
                source={require('@/assets/images/bear/AddUser.png')}
                style={styles.emptyBearImage}
              />
              <Text style={styles.emptyTitle}>Nadie bebe solo...</Text>
              <Text style={styles.emptyDesc}>
                Agrega los nombres de tus amigos para que el BoozeBear asigne
                turnos de Verdad o Reto y Quién es Más automáticamente.
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  clearBtn: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.sm,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: borderWidths.sticker,
    borderColor: colors.danger,
    minHeight: 44,
    justifyContent: 'center',
  },
  clearBtnText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
  },
  inputCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.md,
    marginTop: spacing.sm,
    borderWidth: borderWidths.sticker,
    borderColor: colors.border,
    borderCurve: 'continuous',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  inputBearIcon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  textInput: {
    flex: 1,
    height: 44,
    color: colors.text,
    fontSize: 16,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radii.sm,
    borderWidth: borderWidths.sticker,
    borderColor: colors.borderLight,
  },
  addBtn: {
    paddingHorizontal: 16,
    minHeight: 44,
  },
  presetSection: {
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: borderWidths.hairline,
    borderTopColor: colors.border,
  },
  presetTitle: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  presetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  presetChip: {
    backgroundColor: colors.surfaceElevated,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radii.sm,
    borderWidth: borderWidths.sticker,
    borderColor: colors.borderLight,
    borderCurve: 'continuous',
    minHeight: 44,
    justifyContent: 'center',
  },
  presetChipText: {
    ...typography.caption,
    color: colors.amberLight,
    fontWeight: '600',
  },
  actionsBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginVertical: spacing.sm,
  },
  shuffleBtn: {
    backgroundColor: colors.surfaceElevated,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    borderRadius: radii.md,
    borderWidth: borderWidths.sticker,
    borderColor: colors.borderLight,
    borderCurve: 'continuous',
    minHeight: 44,
    justifyContent: 'center',
  },
  shuffleBtnText: {
    ...typography.caption,
    color: colors.amber,
    fontWeight: '700',
  },
  listContent: {
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: borderWidths.sticker,
    borderColor: colors.border,
    borderCurve: 'continuous',
    minHeight: 56,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  playerIndex: {
    width: 28,
    height: 28,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borderWidths.hairline,
    borderColor: colors.border,
  },
  playerIndexText: {
    color: colors.amber,
    fontSize: 13,
    fontWeight: '800',
  },
  playerName: {
    ...typography.bodyBold,
    color: colors.text,
    fontSize: 17,
  },
  removeBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.full,
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borderWidths.sticker,
    borderColor: 'rgba(239, 68, 68, 0.35)',
  },
  removeBtnText: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: '700',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  emptyBearImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginBottom: spacing.md,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  emptyDesc: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
});
