import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import NavButton from '@/components/game/NavButton';
import GameButton from '@/components/game/GameButton';
import InfoModal from '@/components/game/InfoModal';
import asks from '@/data/Preguntas_QuienEsMas.json';

interface Ask {
  name: string;
  category: string;
}

export default function QuienEsMasScreen() {
  const router = useRouter();

  const [currentQuestion, setCurrentQuestion] = useState<string | undefined>(undefined);
  const [level] = useState<string>('Quien');

  const asksQuienEsMas = asks.asksQuienEsMas.filter(
    (ask: Ask) => ask.category === level
  );

  const muestraQuienEsMas = () => {
    const random = Math.floor(Math.random() * asksQuienEsMas.length);
    setCurrentQuestion(asksQuienEsMas[random]?.name);
  };

  const [showInfo, setShowInfo] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <InfoModal
        visible={showInfo}
        onClose={() => setShowInfo(false)}
        text="Lee la pregunta en voz alta y entre todos decidan quién del grupo es más probable que haga lo que dice la pregunta. ¡El elegido debe beber!"
      />

      <View style={styles.header}>
        <NavButton
          text="Inicio"
          onPress={() => router.back()}
          color="#42214b"
        />
        <NavButton
          text="¿?"
          onPress={() => setShowInfo(true)}
          color="#42214b"
        />
      </View>

      <View style={styles.content}>
        <View style={styles.questionCard}>
          <Text style={styles.questionText}>
            {currentQuestion ?? 'Presiona Siguiente para comenzar'}
          </Text>
        </View>

        <GameButton text="Siguiente" onPress={muestraQuienEsMas} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#683475',
    paddingTop: 50,
  },
  content: {
    flex: 1,
    backgroundColor: '#683475',
    alignItems: 'center',
  },
  questionCard: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e2d8e4',
    marginTop: 145,
    borderRadius: 30,
    width: '90%',
    minHeight: 150,
    padding: 20,
  },
  questionText: {
    fontSize: 27,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
