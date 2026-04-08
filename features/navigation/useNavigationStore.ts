import { create } from 'zustand';

interface NavigationState {
  currentStep: number;
  isOffRoute: boolean;
  distanceToNext: number;
  nextInstruction: string;
  setCurrentStep: (step: number) => void;
  setIsOffRoute: (offRoute: boolean) => void;
  setDistanceToNext: (distance: number) => void;
  setNextInstruction: (instruction: string) => void;
  reset: () => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  currentStep: 0,
  isOffRoute: false,
  distanceToNext: 0,
  nextInstruction: '',
  setCurrentStep: (step) => set({ currentStep: step }),
  setIsOffRoute: (isOffRoute) => set({ isOffRoute }),
  setDistanceToNext: (distanceToNext) => set({ distanceToNext }),
  setNextInstruction: (nextInstruction) => set({ nextInstruction }),
  reset: () => set({ currentStep: 0, isOffRoute: false, distanceToNext: 0, nextInstruction: '' }),
}));
