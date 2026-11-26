import React from 'react';
import { Text, TouchableOpacity, StyleSheet, GestureResponderEvent } from 'react-native';

interface NavButtonProps {
  text: string;
  onPress: (event: GestureResponderEvent) => void;
  color?: string;
}

export default function NavButton({ text, onPress, color = '#d53032' }: NavButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, { backgroundColor: color }]}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  button: {
    marginTop: 10,
    marginHorizontal: 15,
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
