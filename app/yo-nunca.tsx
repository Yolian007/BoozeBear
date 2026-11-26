import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import NavButton from '@/components/game/NavButton';
import GameButton from '@/components/game/GameButton';
import InfoModal from '@/components/game/InfoModal';
import asks from '@/data/Preguntas_YoNunca.json';

interface Ask {
  name: string;
  category: string;
}

export default function YoNuncaScreen() {
  const router = useRouter();

  const [currentQuestion, setCurrentQuestion] = useState<string | undefined>(undefined);
  const [level] = useState<string>('Nunca');

  const AsksYoNunca = asks.AsksYoNunca.filter(
    (ask: Ask) => ask.category === level
  );

  const muestraYoNunca = () => {
    const random = Math.floor(Math.random() * AsksYoNunca.length);
    setCurrentQuestion(AsksYoNunca[random]?.name);
  };

  const [showInfo, setShowInfo] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <InfoModal
        visible={showInfo}
        onClose={() => setShowInfo(false)}
        text="Se lee la frase 'Yo nunca...' en voz alta. Quien sí lo haya hecho, ¡debe beber!"
      />

      <View style={styles.header}>
        <NavButton
          text="Inicio"
          onPress={() => router.back()}
          color="#0d8c4a"
        />
        <NavButton
          text="¿?"
          onPress={() => setShowInfo(true)}
          color="#0d8c4a"
        />
      </View>

      <View style={styles.content}>
        <View style={styles.questionCard}>
          <Text style={styles.label}>Yo nunca...</Text>
          <Text style={styles.questionText}>
            {currentQuestion ?? 'Presiona Siguiente para comenzar'}
          </Text>
        </View>

        <GameButton text="Siguiente" onPress={muestraYoNunca} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#17B862',
    paddingTop: 50,
  },
  content: {
    flex: 1,
    backgroundColor: '#17B862',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionCard: {
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    borderRadius: 30,
    width: '90%',
    minHeight: 150,
    padding: 20,
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
    fontWeight: '600',
  },
  questionText: {
    fontSize: 24,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
