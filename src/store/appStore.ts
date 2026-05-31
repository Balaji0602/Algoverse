import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProgress, Achievement } from '../types';

interface AppState {
  // Navigation
  currentPage: string;
  setCurrentPage: (page: string) => void;

  // Progress
  userProgress: Record<string, UserProgress>;
  updateProgress: (patternId: string, update: Partial<UserProgress>) => void;
  markProblemSolved: (patternId: string, problemId: string) => void;

  // Bookmarks
  bookmarks: string[];
  toggleBookmark: (problemId: string) => void;

  // Achievements
  unlockedAchievements: string[];
  unlockAchievement: (achievementId: string) => void;
  newlyUnlocked: Achievement | null;
  setNewlyUnlocked: (achievement: Achievement | null) => void;

  // Streak
  streak: number;
  lastActiveDate: string;
  updateStreak: () => void;

  // Stats
  totalSolved: number;
  totalXP: number;
  addXP: (amount: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentPage: 'dashboard',
      setCurrentPage: (page) => set({ currentPage: page }),

      userProgress: {},
      updateProgress: (patternId, update) =>
        set((state) => {
          const existing = state.userProgress[patternId];
          const newEntry: UserProgress = {
            patternId,
            solvedProblems: existing?.solvedProblems ?? [],
            visitedPattern: existing?.visitedPattern ?? false,
            completedVisualizer: existing?.completedVisualizer ?? false,
            lastVisited: new Date().toISOString(),
            ...update,
          };
          return {
            userProgress: { ...state.userProgress, [patternId]: newEntry },
          };
        }),

      markProblemSolved: (patternId, problemId) => {
        const state = get();
        const progress = state.userProgress[patternId];
        const alreadySolved = progress?.solvedProblems.includes(problemId);
        if (!alreadySolved) {
          set((s) => ({
            totalSolved: s.totalSolved + 1,
            userProgress: {
              ...s.userProgress,
              [patternId]: {
                patternId,
                solvedProblems: [...(s.userProgress[patternId]?.solvedProblems || []), problemId],
                visitedPattern: true,
                completedVisualizer: s.userProgress[patternId]?.completedVisualizer || false,
                lastVisited: new Date().toISOString(),
              },
            },
          }));
        }
      },

      bookmarks: [],
      toggleBookmark: (problemId) =>
        set((state) => ({
          bookmarks: state.bookmarks.includes(problemId)
            ? state.bookmarks.filter((b) => b !== problemId)
            : [...state.bookmarks, problemId],
        })),

      unlockedAchievements: [],
      unlockAchievement: (achievementId) =>
        set((state) => ({
          unlockedAchievements: state.unlockedAchievements.includes(achievementId)
            ? state.unlockedAchievements
            : [...state.unlockedAchievements, achievementId],
        })),

      newlyUnlocked: null,
      setNewlyUnlocked: (achievement) => set({ newlyUnlocked: achievement }),

      streak: 1,
      lastActiveDate: new Date().toDateString(),
      updateStreak: () => {
        const today = new Date().toDateString();
        const lastActive = get().lastActiveDate;
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (lastActive === today) return;
        if (lastActive === yesterday) {
          set((s) => ({ streak: s.streak + 1, lastActiveDate: today }));
        } else {
          set({ streak: 1, lastActiveDate: today });
        }
      },

      totalSolved: 0,
      totalXP: 0,
      addXP: (amount) => set((s) => ({ totalXP: s.totalXP + amount })),
    }),
    {
      name: 'algoverse-storage',
      partialize: (state) => ({
        userProgress: state.userProgress,
        bookmarks: state.bookmarks,
        unlockedAchievements: state.unlockedAchievements,
        streak: state.streak,
        lastActiveDate: state.lastActiveDate,
        totalSolved: state.totalSolved,
        totalXP: state.totalXP,
      }),
    }
  )
);
