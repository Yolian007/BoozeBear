import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importa las pantallas
import Screen_Home from './Screen_Home';
import Screen_Informacion from './Screen_Informacion';
import Screen_VoR from './Screen_VoR';
import Screen_QuienEsMas from './Screen_QuienEsMas';
import Screen_YoNunca from './Screen_YoNunca';
import Personas from './Personas';

// Define el tipo de la pila de navegación
type RootStackParamList = {
  Screen_Home: undefined;
  Screen_Informacion: undefined;
  Screen_VoR: undefined;
  Screen_QuienEsMas: undefined;
  Screen_YoNunca: undefined;
  Personas: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>(); // Asegúrate de usar el tipo aquí

const MainStack: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, // Esconde el título del stack en la parte superior de la pantalla
        }}
      >
        <Stack.Screen name="Screen_Home" component={Screen_Home} />
        <Stack.Screen name="Screen_Informacion" component={Screen_Informacion} />
        <Stack.Screen name="Screen_VoR" component={Screen_VoR} />
        <Stack.Screen name="Screen_QuienEsMas" component={Screen_QuienEsMas} />
        <Stack.Screen name="Screen_YoNunca" component={Screen_YoNunca} />
        <Stack.Screen name="Personas" component={Personas} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainStack;
