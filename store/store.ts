import { createStore } from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Define el tipo del estado
interface AppState {
  data?: string; // Aquí puedes definir el tipo del estado que tienes
}

// Reducer básico de ejemplo
const rootReducer = (state: AppState = {}, action: any): AppState => {
  switch (action.type) {
    case 'SET_DATA':
      return {
        ...state,
        data: action.payload,
      };
    default:
      return state;
  }
};

// Cargar el estado desde AsyncStorage
const loadStateFromStorage = async (): Promise<AppState> => {
  try {
    const storedState = await AsyncStorage.getItem('appState');
    if (storedState) {
      return JSON.parse(storedState);
    }
    return {}; // Estado inicial vacío si no se encuentra nada
  } catch (e) {
    console.error('Error loading state from AsyncStorage:', e);
    return {}; // Estado vacío en caso de error
  }
};

// Guardar el estado en AsyncStorage
const saveStateToStorage = async (state: AppState) => {
  try {
    await AsyncStorage.setItem('appState', JSON.stringify(state));
  } catch (e) {
    console.error('Error saving state to AsyncStorage:', e);
  }
};

// Crear el store de Redux
export const createStoreWithPersistence = async () => {
  const initialState = await loadStateFromStorage();

  const store = createStore(rootReducer, initialState);

  // Guardar el estado en AsyncStorage cada vez que cambie
  store.subscribe(() => {
    saveStateToStorage(store.getState());
  });

  return store;
};
