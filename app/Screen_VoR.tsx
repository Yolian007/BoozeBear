import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Principal from '@/components/compon/Btn_Principal';
import VoR from '@/components/compon/Btn_VoR';
import Informacion from '@/components/compon/Modal_info';
import asks from '../database/Preguntas_VoR.json';

// Tipo para los datos de la pregunta
interface Ask {
  name: string;
  category: string;
}

// Tipo para las propiedades del componente
interface ScreenVoRProps {
  navigation: any; // Aquí puedes especificar el tipo de navegación si usas React Navigation
}

const Screen_VoR: React.FC<ScreenVoRProps> = ({ navigation }) => {

  // Estado para la pregunta actual
  const [currentQuestion, setCurrentQuestion] = useState<string | undefined>(undefined);
  const [level, setLevel] = useState<string>("Hot");

  // Filtrar las preguntas según la categoría
  const asksVerdad = asks.asksVerdad.filter((ask: Ask) => ask.category === level);
  const asksReto = asks.asksReto.filter((ask: Ask) => ask.category === level);

  // Función para seleccionar una pregunta de "Verdad"
  const muestreVerdad = () => {
    const random = Math.floor(Math.random() * asksVerdad.length);
    setCurrentQuestion(asksVerdad[random]?.name);
  };

  // Función para seleccionar una pregunta de "Reto"
  const muestreReto = () => {
    const random = Math.floor(Math.random() * asksReto.length);
    setCurrentQuestion(asksReto[random]?.name);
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
        <Principal
          text="Inicio"
          onPress={() => { navigation.navigate('Screen_Home'); }}
          styleType="buttonVoR"
        />
        {/* Botón de información */}
        <Principal
          text="¿?"
          onPress={() => { setView(true); }}
          styleType="buttonVoR"
        />
      </View>

      <View style={style.contenido}>
        <View style={{ alignContent: 'center', alignItems: 'center' }}>
          <Text style={{
            marginTop: 135,
            fontSize: 42,
            textTransform: 'uppercase',
            letterSpacing: 3,
            fontWeight: 'bold',
          }}>
            JESUS
          </Text>
          <View style={{
            backgroundColor: "#ffffff",
            borderColor: "#660000",
            borderRadius: 30,
            borderWidth: 1,
            width: '90%',
            height: 125,
            alignContent: "center",
            justifyContent: "center",
          }}>
            <Text style={{
              marginHorizontal: 10,
              marginVertical: 10,
              fontSize: 20,
              fontWeight: 'bold',
              textAlign: "center",
            }}>
              {currentQuestion}
            </Text>
          </View>
        </View>

        <View style={{
          marginTop: 30,
          alignContent: 'center',
          alignItems: 'center',
          width: '63%',
          backgroundColor: "#cc0000",
          borderRadius: 30,
        }}>
          <Text style={{
            marginTop: 10,
            fontSize: 20,
            color: "#ffffff",
            fontWeight: 'bold',
          }}>
            Siguiente: Judas
          </Text>
          <View style={{
            justifyContent: "space-between",
            flexDirection: 'row',
          }}>
            {/* Botones de "Verdad" y "Reto" */}
            <VoR text="Verdad" onPress={muestreVerdad} />
            <VoR text="Reto" onPress={muestreReto} />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Screen_VoR;

const style = StyleSheet.create({
  superior: {
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: "space-between",
    backgroundColor: "#fddeda",
  },
  contenido: {
    flexDirection: "column",
    width: '100%',
    height: "100%",
    backgroundColor: "#fddeda",
    alignItems: 'center',
  },
});
