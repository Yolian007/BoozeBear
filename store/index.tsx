import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { persistReducer, persistStore, Persistor } from 'redux-persist';
import game from './game';

// Tipo para el estado de la aplicación
export interface RootState {
  game: ReturnType<typeof game>; // Ajusta esto dependiendo del tipo del reducer `game`
}

const persistConfig = {
  key: 'root',
  version: 1,
  storage: AsyncStorage, // Usamos AsyncStorage para la persistencia
};

// Reducer combinado
const reducer = combineReducers({
  game, // Reducer `game`
});

// Reducer persistido
const persistedReducer = persistReducer(persistConfig, reducer);

// Configuración del store
export const store = configureStore({
  reducer: persistedReducer,
});

// Configuración de los listeners para Redux Query
setupListeners(store.dispatch);

// Creamos el persistor
export const persistor: Persistor = persistStore(store);
