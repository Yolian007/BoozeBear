import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function CategoryButtons() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => router.push('/verdad-o-reto')}
        style={styles.buttonWrapper}
      >
        <LinearGradient
          colors={['#FF5F6D', '#FFC371']}
          style={styles.gradient}
        >
          <Text style={styles.text}>Verdad o Reto</Text>
        </LinearGradient>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push('/quien-es-mas')}
        style={styles.buttonWrapper}
      >
        <LinearGradient
          colors={['#4c669f', '#3b5998', '#192f6a']}
          style={styles.gradient}
        >
          <Text style={styles.text}>Quién es más</Text>
        </LinearGradient>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push('/yo-nunca')}
        style={styles.buttonWrapper}
      >
        <LinearGradient
          colors={['#11998e', '#38ef7d']}
          style={styles.gradient}
        >
          <Text style={styles.text}>Yo nunca nunca</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 30,
    marginTop: 20,
    gap: 12,
  },
  buttonWrapper: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradient: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
