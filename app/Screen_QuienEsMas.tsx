import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Principal from '@/components/compon/Btn_Principal';
import QEM from '@/components/compon/Btn_QEM';
import Agregar from '@/components/compon/Btn_Agregar';
import Informacion from '@/components/compon/Modal_info';
import asks from '../database/Preguntas_QuienEsMas.json';

// Definir el tipo para los datos de la pregunta
interface Ask {
  name: string;
  category: string;
}

interface ScreenQuienEsMasProps {
  navigation: any; // Aquí puedes especificar el tipo de navegación si usas React Navigation
}

const Screen_QuienEsMas: React.FC<ScreenQuienEsMasProps> = ({ navigation }) => {
  // Estado para la pregunta actual
  const [currentQuestion, setCurrentQuestion] = useState<string | undefined>(undefined);
  const [level, setLevel] = useState<string>("Quien");

  // Filtrar las preguntas según la categoría
  const asksQuienEsMas = asks.asksQuienEsMas.filter((ask: Ask) => ask.category === level);

  // Función para seleccionar una pregunta aleatoria
  const muestraQuienEsMas = () => {
    const random = Math.floor(Math.random() * asksQuienEsMas.length);
    setCurrentQuestion(asksQuienEsMas[random]?.name);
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
          styleType="buttonQEM"
        />
        {/* Botón de información */}
        <Principal
          text="¿?"
          onPress={() => { setView(true); }}
          styleType="buttonQEM"
        />
      </View>

      <View style={style.content}>
        <View
          style={{
            alignContent: 'center',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#e2d8e4',
            marginTop: 145,
            borderRadius: 30,
            width: '90%',
            height: '30%',
          }}
        >
          <Text
            style={{
              fontSize: 27,
              textAlign: 'center',
              fontWeight: 'bold',
            }}
          >
            {currentQuestion}
          </Text>
        </View>

        {/* Botón para la siguiente pregunta */}
        <QEM
          text="Siguiente"
          onPress={muestraQuienEsMas}
        />
      </View>
    </View>
  );
};

export default Screen_QuienEsMas;

const style = StyleSheet.create({
  superior: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#683475',
  },
  content: {
    flexDirection: 'column',
    width: '100%',
    height: '100%',
    backgroundColor: '#683475',
    alignItems: 'center',
  },
});
