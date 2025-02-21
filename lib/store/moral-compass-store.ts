import { create } from 'zustand';
import { theoryCategories } from '../data/category';
import { Dilemma } from '@/lib/types/moral-compass';

type MoralCompassStore = {
  currentDilemmaIndex: number;
  selectedOptions: Record<string, string>;
  categoryScores: Record<string, number>;
  isComplete: boolean;
  gameDilemmas: Dilemma[];
  setGameDilemmas: (dilemmas: Dilemma[]) => void;
  setSelectedOption: (dilemmaId: string, optionId: string) => void;
  nextDilemma: () => void;
  calculateScores: () => void;
  reset: () => void;
};

export const useMoralCompassStore = create<MoralCompassStore>((set, get) => ({
  currentDilemmaIndex: 0,
  selectedOptions: {},
  categoryScores: {},
  isComplete: false,
  gameDilemmas: [],

  setGameDilemmas: (dilemmas) => {
    set({ gameDilemmas: dilemmas });
  },

  setSelectedOption: (dilemmaId, optionId) => {
    set((state) => ({
      selectedOptions: {
        ...state.selectedOptions,
        [dilemmaId]: optionId,
      },
    }));
  },

  nextDilemma: () => {
    set((state) => {
      const nextIndex = state.currentDilemmaIndex + 1;
      const isComplete = nextIndex >= state.gameDilemmas.length;
      
      if (isComplete) {
        get().calculateScores();
      }

      return {
        currentDilemmaIndex: nextIndex,
        isComplete,
      };
    });
  },

  calculateScores: () => {
    set((state) => {
      const scores: Record<string, number> = {};
      
      // Initialize scores for all categories with base score of 1
      theoryCategories.forEach(category => {
        scores[category.id] = 1; // Start with 1 point
      });

      // Calculate additional scores based on selected options
      Object.entries(state.selectedOptions).forEach(([dilemmaId, optionId]) => {
        const dilemma = state.gameDilemmas.find(d => d.id === dilemmaId);
        if (!dilemma) return;

        const selectedOption = dilemma.options.find(o => o.id === optionId);
        if (!selectedOption) return;

        const category = theoryCategories.find(c => c.name === selectedOption.category);
        if (!category) return;

        scores[category.id] = (scores[category.id] || 0) + 1;
      });

      return { categoryScores: scores };
    });
  },

  reset: () => {
    set({
      currentDilemmaIndex: 0,
      selectedOptions: {},
      categoryScores: {},
      isComplete: false,
      gameDilemmas: [],
    });
  },
})); 