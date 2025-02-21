import { create } from 'zustand';
import { dilemmas } from '../data/dilemma';
import { theoryCategories } from '../data/category';
import { Dilemma } from '@/lib/types/moral-compass';

// Import CONFIG from the page
import { CONFIG } from '@/app/moral-compass/page';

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

  setGameDilemmas: (selectedDilemmas) => {
    set({ gameDilemmas: selectedDilemmas });
  },

  setSelectedOption: (dilemmaId: string, optionId: string) => {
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
      const isComplete = nextIndex >= CONFIG.QUESTION_COUNT;
      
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
    const scores: Record<string, number> = {};
    
    // Initialize scores for all categories with base score of 1
    theoryCategories.forEach(category => {
      scores[category.id] = 1; // Start with 1 point
    });

    // Calculate additional scores based on selected options
    Object.entries(get().selectedOptions).forEach(([dilemmaId, optionId]) => {
      const dilemma = get().gameDilemmas.find(d => d.id === dilemmaId);
      const option = dilemma?.options.find(o => o.id === optionId);
      if (option) {
        const categoryId = theoryCategories.find(c => c.name === option.category)?.id;
        if (categoryId) {
          scores[categoryId] = scores[categoryId] + 1;
        }
      }
    });

    set({ categoryScores: scores });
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