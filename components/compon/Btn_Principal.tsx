import React from "react";
import { Text, TouchableOpacity, StyleSheet, GestureResponderEvent } from "react-native";

// Tipos para las propiedades del componente
interface PrincipalProps {
  text: string; // El texto que se muestra en el botón
  onPress: (event: GestureResponderEvent) => void; // La función que se ejecuta al presionar el botón
  styleType: "buttonVoR" | "buttonQEM"; // Tipos específicos para el estilo del botón
}

const Principal: React.FC<PrincipalProps> = ({ text, onPress, styleType }) => {
  // Función para seleccionar el estilo del botón
  const getButtonStyle = () => {
    switch (styleType) {
      case "buttonVoR":
        return styles.buttonVoR;
      case "buttonQEM":
        return styles.buttonQEM;
      default:
        return styles.buttonVoR;
    }
  };

  return (
    <TouchableOpacity onPress={onPress} style={getButtonStyle()}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default Principal;

const styles = StyleSheet.create({
  text: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  buttonVoR: {
    marginTop: 45,
    marginHorizontal: 15,
    width: 60,
    height: 60,
    backgroundColor: "#d53032",
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonQEM: {
    marginTop: 45,
    marginHorizontal: 15,
    width: 60,
    height: 60,
    backgroundColor: "#42214b",
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
