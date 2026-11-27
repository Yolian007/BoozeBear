import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PlayersState {
  players: string[];
  currentIndex: number;
}

const initialState: PlayersState = {
  players: ['Oso Mayor', 'Compita'],
  currentIndex: 0,
};

export const playersSlice = createSlice({
  name: 'players',
  initialState,
  reducers: {
    addPlayer: (state, action: PayloadAction<string>) => {
      const trimmed = action.payload.trim();
      if (trimmed && !state.players.includes(trimmed)) {
        state.players.push(trimmed);
      }
    },
    removePlayer: (state, action: PayloadAction<string>) => {
      state.players = state.players.filter((p) => p !== action.payload);
      if (state.currentIndex >= state.players.length) {
        state.currentIndex = 0;
      }
    },
    clearPlayers: (state) => {
      state.players = [];
      state.currentIndex = 0;
    },
    nextPlayer: (state) => {
      if (state.players.length === 0) return;
      state.currentIndex = (state.currentIndex + 1) % state.players.length;
    },
    shufflePlayers: (state) => {
      for (let i = state.players.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.players[i], state.players[j]] = [state.players[j], state.players[i]];
      }
      state.currentIndex = 0;
    },
    setPlayers: (state, action: PayloadAction<string[]>) => {
      state.players = action.payload;
      state.currentIndex = 0;
    },
  },
});

export const {
  addPlayer,
  removePlayer,
  clearPlayers,
  nextPlayer,
  shufflePlayers,
  setPlayers,
} = playersSlice.actions;

export default playersSlice.reducer;
