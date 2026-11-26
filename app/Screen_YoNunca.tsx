import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Agregar from "@/components/compon/Btn_Agregar";
import Informacion from "@/components/compon/Modal_info";
import asks from "../database/Preguntas_YoNunca.json";

// Tipo para las preguntas
interface Ask {
  name: string;
  category: string;
}

// Tipo para las propiedades del componente
interface ScreenYoNuncaProps {
  navigation: any; // Puedes especificar mejor el tipo de navegación si usas React Navigation
}

const Screen_YoNunca: React.FC<ScreenYoNuncaProps> = ({ navigation }) => {

  // Estado para la pregunta actual
  const [currentQuestion, setCurrentQuestion] = useState<string | undefined>(undefined);
  const [level, setLevel] = useState<string>("Nunca");

  // Filtrar las preguntas según la categoría
  const AsksYoNunca = asks.AsksYoNunca.filter((ask: Ask) => ask.category === level);

  // Función para seleccionar una pregunta aleatoria
  const muestraYoNunca = () => {
    const random = Math.floor(Math.random() * AsksYoNunca.length);
    setCurrentQuestion(AsksYoNunca[random]?.name);
  };

  // Estado para controlar la vista del modal
  const [view, setView] = useState<boolean>(false);

  return (
    <View style={{ flex: 1 }}>
      {/* Modal de información */}
      <Informacion
        view={view}
        setView={setView}
        text="En la pantalla saldrá el nombre de cada jugador con su respectivo reto o verdad, al terminar dale click al boton de verdad o reto para que el siguiente jugador lo cumpla."
      />

      <View style={style.superior}>
        {/* Botón de inicio */}
        <Agregar
          text="Inicio"
          onPress={() => { navigation.navigate('Screen_Home'); }}
        />
        {/* Botón de información */}
        <Agregar
          text="Información"
          onPress={() => { setView(true); }}
        />
      </View>

      <View style={style.content}>
        <View style={{ alignContent: 'center', alignItems: 'center' }}>
          <Text>Pregunta</Text>
          <Text>{currentQuestion}</Text>
        </View>

        <View style={{ flexDirection: 'row' }}>
          {/* Botón para la siguiente pregunta */}
          <Agregar
            text="Next"
            onPress={muestraYoNunca}
          />
        </View>
      </View>
    </View>
  );
};

export default Screen_YoNunca;

const style = StyleSheet.create({
  content: {
    flexDirection: "column",
    marginTop: 10,
    width: '100%',
    backgroundColor: '#17B862',
    alignItems: 'center',
    justifyContent: 'center',
  },
  superior: {
    marginTop: 20,
    marginHorizontal: 10,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: "space-between",
  }
});
