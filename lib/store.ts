import { create } from 'zustand';

interface DilemmaState {
  currentDilemmaId: string | null;
  selectedOption: string | null;
  setCurrentDilemma: (id: string) => void;
  setSelectedOption: (id: string | null) => void;
  resetSelection: () => void;
}

export const useDilemmaStore = create<DilemmaState>((set) => ({
  currentDilemmaId: null,
  selectedOption: null,
  setCurrentDilemma: (id) => set({ currentDilemmaId: id, selectedOption: null }),
  setSelectedOption: (id) => set({ selectedOption: id }),
  resetSelection: () => set({ selectedOption: null }),
}));