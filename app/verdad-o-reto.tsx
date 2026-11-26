import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import NavButton from '@/components/game/NavButton';
import GameButton from '@/components/game/GameButton';
import InfoModal from '@/components/game/InfoModal';
import asks from '@/data/Preguntas_VoR.json';

interface Ask {
  name: string;
  category: string;
}

export default function VerdadORetoScreen() {
  const router = useRouter();

  const [currentQuestion, setCurrentQuestion] = useState<string | undefined>(undefined);
  const [level] = useState<string>('Hot');

  const asksVerdad = asks.asksVerdad.filter((ask: Ask) => ask.category === level);
  const asksReto = asks.asksReto.filter((ask: Ask) => ask.category === level);

  const muestreVerdad = () => {
    const random = Math.floor(Math.random() * asksVerdad.length);
    setCurrentQuestion(asksVerdad[random]?.name);
  };

  const muestreReto = () => {
    const random = Math.floor(Math.random() * asksReto.length);
    setCurrentQuestion(asksReto[random]?.name);
  };

  const [showInfo, setShowInfo] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <InfoModal
        visible={showInfo}
        onClose={() => setShowInfo(false)}
        text="En la pantalla saldrá el nombre de cada jugador con su respectivo reto o verdad. Al terminar, dale click al botón de Verdad o Reto para que el siguiente jugador lo cumpla."
      />

      <View style={styles.header}>
        <NavButton
          text="Inicio"
          onPress={() => router.back()}
          color="#d53032"
        />
        <NavButton
          text="¿?"
          onPress={() => setShowInfo(true)}
          color="#d53032"
        />
      </View>

      <View style={styles.content}>
        {/* Tarjeta de pregunta */}
        <View style={styles.questionCard}>
          <View style={styles.questionInner}>
            <Text style={styles.questionText}>
              {currentQuestion ?? 'Presiona Verdad o Reto para comenzar'}
            </Text>
          </View>
        </View>

        {/* Selector de siguiente jugador y botones */}
        <View style={styles.actionArea}>
          <Text style={styles.nextPlayerLabel}>Siguiente jugador</Text>
          <View style={styles.buttonRow}>
            <GameButton text="Verdad" onPress={muestreVerdad} />
            <GameButton text="Reto" onPress={muestreReto} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fddeda',
    paddingTop: 50,
  },
  content: {
    flex: 1,
    backgroundColor: '#fddeda',
    alignItems: 'center',
  },
  questionCard: {
    marginTop: 80,
    width: '90%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 5,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  questionInner: {
    borderRadius: 15,
    width: '100%',
    minHeight: 125,
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionText: {
    marginHorizontal: 10,
    marginVertical: 10,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  actionArea: {
    marginTop: 30,
    alignItems: 'center',
    backgroundColor: '#cc0000',
    borderRadius: 30,
    width: '63%',
    paddingVertical: 10,
  },
  nextPlayerLabel: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
