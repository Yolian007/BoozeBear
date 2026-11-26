import React from 'react';
import { Text, TouchableOpacity, StyleSheet, GestureResponderEvent } from 'react-native';

interface GameButtonProps {
  text: string;
  onPress: (event: GestureResponderEvent) => void;
}

export default function GameButton({ text, onPress }: GameButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  button: {
    marginTop: 30,
    marginHorizontal: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    backgroundColor: '#e55137',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 120,
  },
});
