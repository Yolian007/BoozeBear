import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Text,
  FlatList,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function PersonasScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [savedNames, setSavedNames] = useState<string[]>([]);

  const saveNames = () => {
    if (name.trim() !== '') {
      setSavedNames((prev) => [...prev, name.trim()]);
      setName('');
    }
  };

  const removeName = (nameToRemove: string) => {
    setSavedNames((prev) => {
      const index = prev.indexOf(nameToRemove);
      if (index === -1) return prev;
      const copy = [...prev];
      copy.splice(index, 1);
      return copy;
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Agregar Jugadores</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          placeholder="Nombre del jugador"
          placeholderTextColor="#999"
          onChangeText={setName}
          value={name}
          style={styles.input}
          onSubmitEditing={saveNames}
        />
        <Pressable onPress={saveNames} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </Pressable>
      </View>

      {/* Lista de jugadores */}
      <FlatList
        data={savedNames}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.nameRow}>
            <Text style={styles.savedName}>{item}</Text>
            <TouchableOpacity onPress={() => removeName(item)}>
              <Text style={styles.removeButton}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Agrega jugadores para comenzar
          </Text>
        }
      />

      {/* Contador */}
      {savedNames.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {savedNames.length} jugador{savedNames.length !== 1 ? 'es' : ''}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
    marginTop: 10,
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
  inputRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    height: 48,
    borderColor: '#ddd',
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#17B862',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 20,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginBottom: 8,
  },
  savedName: {
    fontSize: 18,
    color: '#333',
  },
  removeButton: {
    fontSize: 18,
    color: '#cc0000',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontSize: 16,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  footerText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
});
