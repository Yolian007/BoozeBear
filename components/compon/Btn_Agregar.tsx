import React from "react";
import { Text, TouchableOpacity, StyleSheet, GestureResponderEvent } from "react-native";

// Tipos para las propiedades del componente
interface AgregarProps {
  text: string; // El texto que se muestra en el botón
  onPress: (event: GestureResponderEvent) => void; // La función que se ejecuta al presionar el botón
}

const Agregar: React.FC<AgregarProps> = (props) => {
  const { text, onPress } = props;

  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default Agregar;

const styles = StyleSheet.create({
  text: {
    marginTop: 10,
    color: "red",
    fontWeight: "bold",
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 50,
  },
});
