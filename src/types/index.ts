// ============================================================
// AlgoVerse — Core TypeScript Types
// ============================================================

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type PatternStatus = 'locked' | 'available' | 'in-progress' | 'completed';
export type ProblemStatus = 'unsolved' | 'solved' | 'bookmarked';
export type Language = 'python' | 'javascript' | 'java' | 'cpp';

// ---------- Pattern ----------
export interface Pattern {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  difficulty: Difficulty;
  problemCount: number;
  timeComplexity: string;
  spaceComplexity: string;
  accentClass: string;
  icon: string;
  tags: string[];
  useCases: string[];
  commonMistakes: string[];
  interviewTips: string[];
  hasVisualizer: boolean;
}

// ---------- Problem ----------
export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  patternId: string;
  description: string;
  examples: ProblemExample[];
  constraints: string[];
  hints: string[];
  solutions: Record<Language, string>;
  timeComplexity: string;
  spaceComplexity: string;
  companies: string[];
  frequency: number; // 1-5
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

// ---------- Achievement ----------
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: string;
  xp: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

// ---------- Roadmap Node ----------
export interface RoadmapNode {
  id: string;
  patternId: string;
  label: string;
  tier: 'beginner' | 'intermediate' | 'advanced';
  position: { x: number; y: number };
  dependencies: string[];
}

// ---------- Sliding Window Animation ----------
export interface SlidingWindowStep {
  step: number;
  description: string;
  windowStart: number;
  windowEnd: number;
  windowSum: number;
  maxSum: number;
  operation: 'init' | 'highlight' | 'remove' | 'add' | 'slide' | 'update-max' | 'final';
  removingIndex?: number;
  addingIndex?: number;
  highlightedCodeLines: Record<Language, number[]>;
  variables: {
    window_sum: number;
    max_sum: number;
    left: number;
    right: number;
  };
}

// ---------- User Progress ----------
export interface UserProgress {
  patternId: string;
  solvedProblems: string[];
  visitedPattern: boolean;
  completedVisualizer: boolean;
  lastVisited: string;
}

// ---------- Animation Control ----------
export type AnimationSpeed = 0.5 | 1 | 2 | 4;

export interface AnimationState {
  isPlaying: boolean;
  isPaused: boolean;
  currentStep: number;
  totalSteps: number;
  speed: AnimationSpeed;
}
