import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const PENALTIES = [
  '🍻 1 Trago',
  '🍻 2 Tragos',
  '🥃 ¡Un Shot!',
  '🍺 Fondo blanco',
  '👉 Reparte 2 tragos a quien quieras',
  '🤐 Silencio por 1 ronda o tomas 3 tragos',
  '💃 Haz un baile o 2 tragos',
  '👥 Los que tengan vaso vacío, ¡beben!',
  '⚡ Ronda rápida: todos toman 1 trago',
];

export interface GameState {
  currentPenalty: string;
  roundCount: number;
}

const initialState: GameState = {
  currentPenalty: '🍻 1 Trago',
  roundCount: 1,
};

export const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    nextRound: (state) => {
      state.roundCount += 1;
      const randomIdx = Math.floor(Math.random() * PENALTIES.length);
      state.currentPenalty = PENALTIES[randomIdx];
    },
    setCustomPenalty: (state, action: PayloadAction<string>) => {
      state.currentPenalty = action.payload;
    },
    resetGameStats: (state) => {
      state.roundCount = 1;
      state.currentPenalty = '🍻 1 Trago';
    },
  },
});

export const { nextRound, setCustomPenalty, resetGameStats } = gameSlice.actions;

export default gameSlice.reducer;
