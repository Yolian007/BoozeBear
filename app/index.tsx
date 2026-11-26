import React from 'react';
import { View } from 'react-native';
import MainStack from '../app/MainStack';
import { Provider } from 'react-redux';
import { persistor, store } from '../store'
import { PersistGate } from 'redux-persist/integration/react';

// Tipos para las propiedades del componente
interface AppProps {}

const Index: React.FC<AppProps> = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <View style={{ flex: 1 }}>
          <MainStack />
        </View>
      </PersistGate>
    </Provider>
  );
};

export default Index;
