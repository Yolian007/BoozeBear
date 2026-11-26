import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Definir el tipo del estado inicial
interface GameState {
  value: number;
}

const counterSlice = createSlice({
  name: 'game',
  initialState: { value: 0 } as GameState, // Especificamos el tipo del estado inicial
  reducers: {
    // Acción para incrementar el valor
    increment: (state, action: PayloadAction<number>) => {
      state.value += action.payload; // Aseguramos que `action.payload` sea un número
    },
    // Acción para decrementar el valor
    decrement: (state, action: PayloadAction<number>) => {
      state.value -= action.payload; // Aseguramos que `action.payload` sea un número
    },
  },
});

// Exportar las acciones para usarlas en otros lugares
export const { increment, decrement } = counterSlice.actions;

// Exportar el reducer para usarlo en el store
export default counterSlice.reducer;
