import { create } from 'zustand';
import type { AnimationSpeed, SlidingWindowStep } from '../types';

interface AnimationStore {
  isPlaying: boolean;
  isPaused: boolean;
  currentStep: number;
  totalSteps: number;
  speed: AnimationSpeed;
  steps: SlidingWindowStep[];
  intervalId: ReturnType<typeof setInterval> | null;

  // Actions
  setSteps: (steps: SlidingWindowStep[]) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  nextStep: () => void;
  prevStep: () => void;
  setSpeed: (speed: AnimationSpeed) => void;
  goToStep: (step: number) => void;
  tick: () => void;
}

export const useAnimationStore = create<AnimationStore>((set, get) => ({
  isPlaying: false,
  isPaused: false,
  currentStep: 0,
  totalSteps: 0,
  speed: 1,
  steps: [],
  intervalId: null,

  setSteps: (steps) => set({ steps, totalSteps: steps.length, currentStep: 0, isPlaying: false, isPaused: false }),

  play: () => {
    const state = get();
    if (state.isPlaying) return;
    if (state.currentStep >= state.totalSteps - 1) {
      // Reset to beginning
      set({ currentStep: 0 });
    }
    set({ isPlaying: true, isPaused: false });
    const delay = 1000 / state.speed;
    const id = setInterval(() => {
      get().tick();
    }, delay);
    set({ intervalId: id });
  },

  pause: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({ isPlaying: false, isPaused: true, intervalId: null });
  },

  resume: () => {
    const state = get();
    if (state.isPlaying) return;
    set({ isPlaying: true, isPaused: false });
    const delay = 1000 / state.speed;
    const id = setInterval(() => {
      get().tick();
    }, delay);
    set({ intervalId: id });
  },

  reset: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({ isPlaying: false, isPaused: false, currentStep: 0, intervalId: null });
  },

  nextStep: () => {
    const { currentStep, totalSteps, isPlaying } = get();
    if (isPlaying) return;
    if (currentStep < totalSteps - 1) {
      set({ currentStep: currentStep + 1 });
    }
  },

  prevStep: () => {
    const { currentStep, isPlaying } = get();
    if (isPlaying) return;
    if (currentStep > 0) {
      set({ currentStep: currentStep - 1 });
    }
  },

  setSpeed: (speed) => {
    const state = get();
    set({ speed });
    if (state.isPlaying) {
      // Restart with new speed
      if (state.intervalId) clearInterval(state.intervalId);
      const delay = 1000 / speed;
      const id = setInterval(() => {
        get().tick();
      }, delay);
      set({ intervalId: id });
    }
  },

  goToStep: (step) => {
    const { totalSteps } = get();
    if (step >= 0 && step < totalSteps) {
      set({ currentStep: step });
    }
  },

  tick: () => {
    const { currentStep, totalSteps, intervalId } = get();
    if (currentStep >= totalSteps - 1) {
      if (intervalId) clearInterval(intervalId);
      set({ isPlaying: false, isPaused: false, intervalId: null });
      return;
    }
    set({ currentStep: currentStep + 1 });
  },
}));
