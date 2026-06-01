import React, { useState, useCallback } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Input, Stack, Chip } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimationStore } from '../../store/animationStore';
import AnimationControls from './controls/AnimationControls';
import CodeVisualizer from './CodeVisualizer';
import type { SlidingWindowStep, Language } from '../../types';
import { Shuffle, BookOpen, ArrowRight } from 'lucide-react';
import { useAppTheme } from '../../theme';

const DEFAULT_ARRAY = [1, 2, 4, 6, 8, 10];
const DEFAULT_TARGET = 10;

export const TWO_POINTERS_CODE = {
  python: {
    code: `def two_sum_sorted(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        curr_sum = arr[left] + arr[right]
        if curr_sum == target:
            return [left, right]
        elif curr_sum < target:
            left += 1   # Increase sum
        else:
            right -= 1  # Decrease sum
    return []`,
    lineMap: {}
  },
  javascript: {
    code: `function twoSumSorted(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    else if (sum < target) left++;
    else right--;
  }
  return [];
}`,
    lineMap: {}
  },
  java: {
    code: `public int[] twoSumSorted(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left < right) {
        int sum = arr[left] + arr[right];
        if (sum == target) return new int[]{left, right};
        else if (sum < target) left++;
        else right--;
    }
    return new int[]{};
}`,
    lineMap: {}
  },
  cpp: {
    code: `vector<int> twoSumSorted(vector<int>& arr, int target) {
    int left = 0, right = arr.size() - 1;
    while (left < right) {
        int sum = arr[left] + arr[right];
        if (sum == target) return {left, right};
        else if (sum < target) left++;
        else right--;
    }
    return {};
}`,
    lineMap: {}
  }
};

const EXAMPLES = [
  { arr: [1, 2, 4, 6, 8, 10], target: 10, label: 'Classic Pair (2+8)' },
  { arr: [1, 3, 5, 7, 9], target: 12, label: 'Medium Odd Target (3+9)' },
  { arr: [-4, -1, 2, 5, 8], target: 4, label: 'With Negatives (-1+5)' },
  { arr: [2, 3, 5, 8], target: 15, label: 'No Match' },
];

export function generateTwoPointersSteps(arr: number[], target: number): SlidingWindowStep[] {
  const steps: SlidingWindowStep[] = [];
  let left = 0;
  let right = arr.length - 1;
  let stepIdx = 0;

  const makeStep = (
    desc: string,
    l: number,
    r: number,
    op: SlidingWindowStep['operation'],
    lines: number[]
  ): SlidingWindowStep => ({
    step: stepIdx++,
    description: desc,
    windowStart: l,
    windowEnd: r,
    windowSum: arr[l] + arr[r],
    maxSum: target,
    operation: op,
    highlightedCodeLines: {
      python: lines,
      javascript: lines,
      java: lines,
      cpp: lines,
    },
    variables: {
      window_sum: arr[l] + arr[r],
      max_sum: target,
      left: l,
      right: r,
    },
  });

  // Step 0: Initial State
  steps.push(makeStep("Initialize pointers. L starts at index 0, R starts at index N-1.", left, right, 'init', [2]));

  while (left < right) {
    const sum = arr[left] + arr[right];
    
    // Sum checking step
    steps.push(makeStep(
      `Evaluate sum at pointers: arr[${left}] + arr[${right}] = ${arr[left]} + ${arr[right]} = ${sum}. Target is ${target}.`,
      left, right, 'highlight', [4]
    ));

    if (sum === target) {
      steps.push(makeStep(
        `🎉 Match found! arr[${left}] + arr[${right}] = ${sum} matches target sum of ${target}. Pair indices are [${left}, ${right}].`,
        left, right, 'final', [5, 6]
      ));
      return steps;
    } else if (sum < target) {
      const prevL = left;
      left++;
      steps.push(makeStep(
        `Sum (${sum}) < target (${target}). We need a larger sum. Since the array is sorted, we shift the Left pointer right from index ${prevL} to ${left} to increase the sum.`,
        left, right, 'add', [7, 8]
      ));
    } else {
      const prevR = right;
      right--;
      steps.push(makeStep(
        `Sum (${sum}) > target (${target}). We need a smaller sum. Since the array is sorted, we shift the Right pointer left from index ${prevR} to ${right} to decrease the sum.`,
        left, right, 'remove', [9, 10]
      ));
    }
  }

  steps.push({
    step: stepIdx,
    description: `❌ Completed scan! Left (${left}) and Right (${right}) pointers met without locating target sum of ${target}. No matching pair exists.`,
    windowStart: left,
    windowEnd: right,
    windowSum: 0,
    maxSum: target,
    operation: 'final',
    highlightedCodeLines: {
      python: [11],
      javascript: [11],
      java: [11],
      cpp: [11],
    },
    variables: {
      window_sum: 0,
      max_sum: target,
      left: left,
      right: right,
    },
  });

  return steps;
}

const TwoPointersVisualizer: React.FC = () => {
  const [arr, setArr] = useState<number[]>(DEFAULT_ARRAY);
  const [target, setTarget] = useState(DEFAULT_TARGET);
  const [language, setLanguage] = useState<Language>('python');
  const [showCode, setShowCode] = useState(true);
  const { isDark } = useAppTheme();

  const { setSteps, steps, currentStep, reset } = useAnimationStore();

  const reinitialize = useCallback((newArr: number[], newTarget: number) => {
    reset();
    const sorted = [...newArr].sort((a, b) => a - b);
    setArr(sorted);
    const newSteps = generateTwoPointersSteps(sorted, newTarget);
    setSteps(newSteps);
  }, [reset, setSteps]);

  React.useEffect(() => {
    reinitialize(arr, target);
  }, []);

  const handleRandom = () => {
    const newArr = Array.from({ length: 6 }, () => Math.floor(Math.random() * 15) + 1);
    const sum = newArr[Math.floor(Math.random() * 3)] + newArr[Math.floor(Math.random() * 3) + 3];
    reinitialize(newArr, sum);
    setTarget(sum);
  };

  const handleExample = (ex: typeof EXAMPLES[0]) => {
    setTarget(ex.target);
    reinitialize(ex.arr, ex.target);
  };

  const currentStepData = steps[currentStep] || null;
  const activeL = currentStepData?.variables.left ?? 0;
  const activeR = currentStepData?.variables.right ?? 0;
  const activeSum = currentStepData?.variables.window_sum ?? 0;

  const stats = [
    { label: 'Current Sum', value: activeSum, color: isDark ? '#3B82F6' : '#2563EB' },
    { label: 'Target Sum', value: target, color: isDark ? '#F59E0B' : '#D97706' },
    { label: 'Left Pointer (L)', value: `idx ${activeL}`, color: isDark ? '#8B5CF6' : '#7C3AED' },
    { label: 'Right Pointer (R)', value: `idx ${activeR}`, color: isDark ? '#EF4444' : '#DC2626' },
  ];

  return (
    <Stack spacing={3}>
      {/* Interactive Controls */}
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mb: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
              🎮 Interactive Two Pointers Controls
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, ml: 'auto', flexWrap: 'wrap' }}>
              {EXAMPLES.map((ex, i) => (
                <Button
                  key={i}
                  onClick={() => handleExample(ex)}
                  component={motion.button}
                  whileTap={{ scale: 0.96 }}
                  variant="outlined"
                  size="small"
                  sx={{
                    borderRadius: 2,
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                    color: 'text.secondary',
                    background: isDark ? '#111A2E' : '#FFFFFF',
                    '&:hover': { borderColor: 'primary.main', background: isDark ? '#1E293B' : '#F1F5F9' },
                  }}
                >
                  {ex.label}
                </Button>
              ))}
              <Button
                onClick={handleRandom}
                component={motion.button}
                whileTap={{ scale: 0.96 }}
                variant="outlined"
                size="small"
                startIcon={<Shuffle size={13} />}
                sx={{
                  borderRadius: 2,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderColor: 'rgba(139,92,246,0.3)',
                  color: isDark ? '#A78BFA' : '#7C3AED',
                  background: isDark ? 'rgba(139,92,246,0.06)' : 'rgba(124,58,237,0.02)',
                  '&:hover': { borderColor: 'secondary.main', background: isDark ? 'rgba(139,92,246,0.12)' : 'rgba(124,58,237,0.06)' },
                }}
              >
                Random
              </Button>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary', minWidth: 60 }}>
              Target:
            </Typography>
            <Input
              type="number"
              value={target}
              onChange={e => {
                const val = parseInt(e.target.value) || 0;
                setTarget(val);
                reinitialize(arr, val);
              }}
              sx={{
                width: 80,
                textAlign: 'center',
                fontWeight: 700,
                fontSize: '1rem',
                borderBottom: '2px solid #3B82F6',
                fontFamily: '"JetBrains Mono", monospace',
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Visual Workspace */}
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
        <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', gap: 2.5, position: 'relative', py: 6, width: '100%', justifyContent: 'center' }}>
            {arr.map((val, idx) => {
              const isL = idx === activeL;
              const isR = idx === activeR;

              return (
                <Box key={idx} sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {/* Left Pointer label */}
                  {isL && (
                    <Box
                      component={motion.div}
                      layoutId="pointer-left"
                      sx={{
                        position: 'absolute',
                        top: -36,
                        px: 1.5,
                        py: 0.25,
                        bgcolor: '#8B5CF6',
                        color: 'white',
                        borderRadius: 2,
                        fontWeight: 800,
                        fontSize: '0.7rem',
                        boxShadow: '0 4px 10px rgba(139,92,246,0.3)',
                      }}
                    >
                      L
                    </Box>
                  )}

                  {/* Array block */}
                  <Box
                    component={motion.div}
                    animate={{
                      scale: isL || isR ? 1.1 : 1,
                      borderColor: isL ? '#8B5CF6' : isR ? '#EF4444' : isDark ? '#334155' : '#E2E8F0',
                      backgroundColor: isL ? 'rgba(139,92,246,0.15)' : isR ? 'rgba(239,68,68,0.15)' : isDark ? '#111A2E' : '#FFFFFF',
                    }}
                    sx={{
                      width: 56,
                      height: 56,
                      border: '2px solid',
                      borderRadius: 3.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      fontFamily: '"JetBrains Mono", monospace',
                      color: isL ? '#A78BFA' : isR ? '#F87171' : 'text.primary',
                    }}
                  >
                    {val}
                  </Box>

                  {/* Right Pointer label */}
                  {isR && (
                    <Box
                      component={motion.div}
                      layoutId="pointer-right"
                      sx={{
                        position: 'absolute',
                        bottom: -36,
                        px: 1.5,
                        py: 0.25,
                        bgcolor: '#EF4444',
                        color: 'white',
                        borderRadius: 2,
                        fontWeight: 800,
                        fontSize: '0.7rem',
                        boxShadow: '0 4px 10px rgba(239,68,68,0.3)',
                      }}
                    >
                      R
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>

          {/* Real-time stats */}
          <Grid container spacing={2} sx={{ mt: 4, width: '100%' }}>
            {stats.map(stat => (
              <Grid size={{ xs: 6, md: 3 }} key={stat.label}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    textAlign: 'center',
                    background: isDark ? '#111A2E' : '#FFFFFF',
                    border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 800, color: stat.color, fontFamily: '"JetBrains Mono", monospace', mb: 0.5 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <AnimationControls />

      {/* Code Sync Visualizer */}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
            💻 Code Execution Visualizer
          </Typography>
        </Box>
        {showCode && (
          <CodeVisualizer
            language={language}
            onLanguageChange={setLanguage}
            step={currentStepData}
          />
        )}
      </Box>
    </Stack>
  );
};

export default TwoPointersVisualizer;
