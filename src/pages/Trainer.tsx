import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Button, Chip, Stack, Alert, AlertTitle } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { useAppTheme } from '../theme';
import { Target, Trophy, HelpCircle, CheckCircle2, XCircle, Sparkles, BookOpen } from 'lucide-react';

interface Question {
  id: number;
  problem: string;
  options: string[];
  correct: string;
  clues: string[];
  explanation: string;
}

const TRAINER_QUESTIONS: Question[] = [
  {
    id: 1,
    problem: "Given an array of positive integers nums and a positive integer target, return the minimal length of a contiguous subarray of which the sum is greater than or equal to target. If there is no such subarray, return 0 instead.",
    options: ["Sliding Window", "HashMap Lookup", "Two Pointers", "Dynamic Programming", "Heap", "BFS", "DFS"],
    correct: "Sliding Window",
    clues: ["contiguous subarray", "minimal length", "sum greater than or equal to"],
    explanation: "Because the problem asks for a contiguous subarray and involves expanding/shrinking boundaries based on a running sum constraint, it fits the Variable-Size Sliding Window pattern perfectly."
  },
  {
    id: 2,
    problem: "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time.",
    options: ["Sliding Window", "HashMap Lookup", "Two Pointers", "Dynamic Programming", "Heap", "BFS", "DFS"],
    correct: "HashMap Lookup",
    clues: ["unsorted array", "longest consecutive", "O(n) time"],
    explanation: "Using a HashSet or HashMap allows us to query the existence of consecutive numbers (num - 1, num + 1) in O(1) time. This avoids sorting, which would take O(n log n)."
  },
  {
    id: 3,
    problem: "Given an array of integers sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.",
    options: ["Sliding Window", "HashMap Lookup", "Two Pointers", "Dynamic Programming", "Heap", "BFS", "DFS"],
    correct: "Two Pointers",
    clues: ["sorted in non-decreasing order", "squares of each number"],
    explanation: "Since the array contains negative numbers, their squares will be largest at the boundaries (ends). Placing one pointer at the start and another at the end allows us to populate the output array in a single O(n) scan."
  },
  {
    id: 4,
    problem: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    options: ["Sliding Window", "HashMap Lookup", "Two Pointers", "Dynamic Programming", "Heap", "BFS", "DFS"],
    correct: "Dynamic Programming",
    clues: ["distinct ways", "either climb 1 or 2 steps", "reach the top"],
    explanation: "This problem exhibits overlapping subproblems (the number of ways to reach step i depends on step i-1 and i-2) and optimal substructure, making it a classic 1D Dynamic Programming problem."
  },
  {
    id: 5,
    problem: "Given an n x n binary grid grid, return the length of the shortest clear path in the matrix. If there is no clear path, return -1. A clear path is a path from the top-left cell to the bottom-right cell visiting only 0s.",
    options: ["Sliding Window", "HashMap Lookup", "Two Pointers", "Dynamic Programming", "Heap", "BFS", "DFS"],
    correct: "BFS",
    clues: ["shortest clear path", "binary grid", "visiting only 0s"],
    explanation: "BFS is the standard approach for finding the shortest path in an unweighted grid or graph structure, expanding horizontally level-by-level."
  }
];

const Trainer: React.FC = () => {
  const { isDark } = useAppTheme();
  const { addXP, totalXP } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showClues, setShowClues] = useState(false);
  const [streakCount, setStreakCount] = useState(0);

  const currentQuestion = TRAINER_QUESTIONS[currentIndex];

  const handleOptionClick = (option: string) => {
    if (answered) return;
    setSelectedOption(option);
    setAnswered(true);

    if (option === currentQuestion.correct) {
      addXP(50); // Reward 50 XP
      setStreakCount(prev => prev + 1);
    } else {
      setStreakCount(0);
    }
  };

  const handleNext = () => {
    setAnswered(false);
    setSelectedOption(null);
    setShowClues(false);
    setCurrentIndex((currentIndex + 1) % TRAINER_QUESTIONS.length);
  };

  const renderProblemText = () => {
    if (!showClues) return currentQuestion.problem;

    let text = currentQuestion.problem;
    // Simple replacement to highlight clues
    currentQuestion.clues.forEach(clue => {
      const regex = new RegExp(`(${clue})`, 'gi');
      text = text.replace(regex, `<span class="highlight-clue" style="background: rgba(139, 92, 246, 0.25); border-bottom: 2px dashed #8B5CF6; font-weight: bold; color: ${isDark ? '#C084FC' : '#7C3AED'}; padding: 2px 4px; border-radius: 4px;">$1</span>`);
    });

    return <span dangerouslySetInnerHTML={{ __html: text }} />;
  };

  return (
    <Box sx={{ p: 3, maxWidth: 900, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Header Panel */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: 1.5 }}>
            🎯 Pattern Recognition Trainer
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            Boost your problem-solving intuition by identifying key algorithmic indicators.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Chip
            icon={<Trophy size={14} style={{ color: '#F59E0B' }} />}
            label={`${totalXP} XP`}
            sx={{
              height: 36,
              fontWeight: 700,
              fontSize: '0.85rem',
              backgroundColor: isDark ? 'rgba(245,158,11,0.15)' : 'rgba(245,158,11,0.06)',
              borderColor: 'rgba(245,158,11,0.3)',
              borderWidth: 1,
              borderStyle: 'solid',
              color: isDark ? '#FBBF24' : '#D97706',
            }}
          />
          <Chip
            icon={<Sparkles size={14} style={{ color: '#8B5CF6' }} />}
            label={`${streakCount} Streak`}
            sx={{
              height: 36,
              fontWeight: 700,
              fontSize: '0.85rem',
              backgroundColor: isDark ? 'rgba(139,92,246,0.15)' : 'rgba(139,92,246,0.06)',
              borderColor: 'rgba(139,92,246,0.3)',
              borderWidth: 1,
              borderStyle: 'solid',
              color: isDark ? '#C084FC' : '#7C3AED',
            }}
          />
        </Stack>
      </Box>

      {/* Main Board */}
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`, borderRadius: 4 }}>
        <CardContent sx={{ p: 4 }}>
          {/* Question Index */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Challenge {currentIndex + 1} of {TRAINER_QUESTIONS.length}
            </Typography>
            <Button
              size="small"
              onClick={() => setShowClues(!showClues)}
              startIcon={<HelpCircle size={14} />}
              sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.75rem', borderRadius: 2 }}
            >
              {showClues ? "Hide Clues" : "Show Clue Highlights"}
            </Button>
          </Box>

          {/* Problem Statement Box */}
          <Box
            sx={{
              p: 3,
              borderRadius: 3,
              background: isDark ? '#0F172A' : '#FFFFFF',
              border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
              fontFamily: 'Inter, sans-serif',
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: 'text.primary',
              mb: 4,
              boxShadow: isDark ? 'inset 0 2px 4px rgba(0,0,0,0.2)' : 'none',
            }}
          >
            {renderProblemText()}
          </Box>

          {/* Options Grid */}
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.secondary', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            🧭 Select the correct algorithmic pattern:
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: answered ? 4 : 0 }}>
            {currentQuestion.options.map(option => {
              const isSelected = selectedOption === option;
              const isCorrectOption = option === currentQuestion.correct;              let btnStyle: any = {
                justifyContent: 'flex-start',
                py: 1.75,
                px: 2.5,
                fontSize: '0.9rem',
                fontWeight: 700,
                borderRadius: 3,
                textTransform: 'none',
                fontFamily: 'Poppins, sans-serif',
                border: '2px solid',
                borderColor: isDark ? '#334155' : '#E2E8F0',
                background: isDark ? '#111A2E' : '#FFFFFF',
                color: 'text.secondary',
                opacity: 1,
                '&:hover': {
                  borderColor: 'primary.main',
                  background: isDark ? 'rgba(59,130,246,0.06)' : 'rgba(59,130,246,0.02)',
                }
              };

              if (answered) {
                if (isCorrectOption) {
                  btnStyle = {
                    ...btnStyle,
                    borderColor: '#22C55E',
                    background: 'rgba(34,197,94,0.15)',
                    color: '#22C55E',
                    '&:hover': { borderColor: '#22C55E', background: 'rgba(34,197,94,0.15)' }
                  };
                } else if (isSelected) {
                  btnStyle = {
                    ...btnStyle,
                    borderColor: '#EF4444',
                    background: 'rgba(239,68,68,0.15)',
                    color: '#EF4444',
                    '&:hover': { borderColor: '#EF4444', background: 'rgba(239,68,68,0.15)' }
                  };
                } else {
                  btnStyle = {
                    ...btnStyle,
                    opacity: 0.5,
                    '&:hover': { borderColor: isDark ? '#334155' : '#E2E8F0', background: isDark ? '#111A2E' : '#FFFFFF' }
                  };
                }
              }

              return (
                <Button
                  key={option}
                  onClick={() => handleOptionClick(option)}
                  disabled={answered}
                  variant="outlined"
                  sx={btnStyle}
                  startIcon={
                    answered && isCorrectOption ? (
                      <CheckCircle2 size={18} style={{ color: '#22C55E' }} />
                    ) : answered && isSelected ? (
                      <XCircle size={18} style={{ color: '#EF4444' }} />
                    ) : (
                      <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'text.disabled', mx: 0.75 }} />
                    )
                  }
                >
                  {option}
                </Button>
              );
            })}
          </Box>

          {/* Feedback Section */}
          <AnimatePresence>
            {answered && (
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
              >
                <Alert
                  severity={selectedOption === currentQuestion.correct ? "success" : "error"}
                  icon={selectedOption === currentQuestion.correct ? <Sparkles size={20} /> : <XCircle size={20} />}
                  sx={{
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: selectedOption === currentQuestion.correct ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)',
                    backgroundColor: selectedOption === currentQuestion.correct ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
                  }}
                >
                  <AlertTitle sx={{ fontWeight: 700, fontSize: '1rem' }}>
                    {selectedOption === currentQuestion.correct ? "🎉 That's Correct! (+50 XP)" : "❌ Incorrect Match"}
                  </AlertTitle>
                  <Typography variant="body2" sx={{ lineHeight: 1.6, mt: 0.5 }}>
                    {currentQuestion.explanation}
                  </Typography>
                </Alert>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button
                    onClick={handleNext}
                    variant="contained"
                    size="large"
                    sx={{
                      borderRadius: 3,
                      px: 4,
                      fontWeight: 700,
                      textTransform: 'none',
                      background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                      color: 'white',
                      boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                        boxShadow: '0 6px 16px rgba(59,130,246,0.4)',
                      }
                    }}
                  >
                    Next Challenge →
                  </Button>
                </Box>
              </Box>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Trainer;
