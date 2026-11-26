import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function InformacionScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Información</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>🐻 BoozeBear</Text>
        <Text style={styles.description}>
          App de juegos para beber con amigos. Incluye tres modos de juego:
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🔴 Verdad o Reto</Text>
          <Text style={styles.cardText}>
            Elige entre responder una verdad o cumplir un reto. ¡Si no lo haces, bebes!
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🟣 Quién es más</Text>
          <Text style={styles.cardText}>
            Lee la pregunta y entre todos decidan quién es más probable. ¡El elegido bebe!
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🟢 Yo nunca</Text>
          <Text style={styles.cardText}>
            Se lee "Yo nunca..." y quien sí lo haya hecho, ¡debe beber!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  backButton: {
    fontSize: 16,
    color: '#6a11cb',
    fontWeight: '600',
  },
  headerText: {
    fontSize: 22,
    color: '#333',
    fontWeight: 'bold',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
  },
});
