import React from "react";
import { View, Text } from "react-native";

// Tipo para las propiedades del componente
interface ScreenInformacionProps {
  navigation: any; // Puedes especificar mejor el tipo si usas React Navigation
}

const Screen_Informacion: React.FC<ScreenInformacionProps> = ({ navigation }) => {
  return (
    <View>
      <Text>INFORMACIÓN</Text>
    </View>
  );
};

export default Screen_Informacion;
