import React from "react";
import { Text, TouchableOpacity, StyleSheet, GestureResponderEvent } from "react-native";

// Tipos para las propiedades del componente
interface QEMProps {
  text: string; // El texto que se muestra en el botón
  onPress: (event: GestureResponderEvent) => void; // La función que se ejecuta al presionar el botón
}

const QEM: React.FC<QEMProps> = ({ text, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default QEM;

const styles = StyleSheet.create({
  text: {
    fontSize: 28,
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "center",
  },
  button: {
    marginTop: 70,
    marginHorizontal: 5,
    width: 170,
    height: 70,
    borderRadius: 40,
    backgroundColor: "#e55137",
    justifyContent: 'center',
  },
});
