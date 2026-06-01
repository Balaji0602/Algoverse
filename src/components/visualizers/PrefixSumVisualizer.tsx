import React, { useState, useCallback } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Stack, Slider, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { useAnimationStore } from '../../store/animationStore';
import AnimationControls from './controls/AnimationControls';
import CodeVisualizer from './CodeVisualizer';
import type { SlidingWindowStep, Language } from '../../types';
import { Shuffle } from 'lucide-react';
import { useAppTheme } from '../../theme';

const DEFAULT_ARRAY = [2, 4, 1, 5, 3];

export const PREFIX_SUM_CODE = {
  python: {
    code: `def build_prefix_sum(arr):
    n = len(arr)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + arr[i]
    return prefix

# Query range [L, R]
sum_L_R = prefix[R + 1] - prefix[L]`,
    lineMap: {}
  },
  javascript: {
    code: `function buildPrefixSum(arr) {
  const n = arr.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + arr[i];
  }
  return prefix;
}
// Query [L, R]: prefix[R + 1] - prefix[L]`,
    lineMap: {}
  },
  java: {
    code: `public int[] buildPrefixSum(int[] arr) {
    int n = arr.length;
    int[] prefix = new int[n + 1];
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    return prefix;
}
// Query [L, R]: prefix[R + 1] - prefix[L]`,
    lineMap: {}
  },
  cpp: {
    code: `vector<int> buildPrefixSum(vector<int>& arr) {
    int n = arr.size();
    vector<int> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    return prefix;
}
// Query [L, R]: prefix[R + 1] - prefix[L]`,
    lineMap: {}
  }
};

export function generatePrefixSumSteps(arr: number[], qL: number, qR: number): SlidingWindowStep[] {
  const steps: SlidingWindowStep[] = [];
  const n = arr.length;
  const prefix = new Array(n + 1).fill(0);
  let stepIdx = 0;

  const makeStep = (
    desc: string,
    idx: number,
    op: SlidingWindowStep['operation'],
    lines: number[],
    extraVar = {}
  ): SlidingWindowStep => ({
    step: stepIdx++,
    description: desc,
    windowStart: qL,
    windowEnd: qR,
    windowSum: prefix[qR + 1] - prefix[qL],
    maxSum: 0,
    operation: op,
    highlightedCodeLines: {
      python: lines,
      javascript: lines,
      java: lines,
      cpp: lines,
    },
    variables: {
      window_sum: prefix[idx], // represent active prefix sum value
      max_sum: idx - 1,       // represent active index
      left: qL,
      right: qR,
      ...extraVar
    } as any,
  });

  // Step 0: Initial state
  steps.push(makeStep("Initialize Prefix Sum array of size N + 1 with zeroes.", 0, 'init', [3], { activeBuildIdx: -1 }));

  // Step 1 to N: Accumulator loop
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + arr[i];
    steps.push(makeStep(
      `Compute prefix[${i + 1}] = prefix[${i}] + arr[${i}] = ${prefix[i]} + ${arr[i]} = ${prefix[i + 1]}.`,
      i + 1, 'add', [4, 5], { activeBuildIdx: i }
    ));
  }

  // Final range query step
  const sum = prefix[qR + 1] - prefix[qL];
  steps.push(makeStep(
    `Resolve Range Query [${qL}..${qR}]: prefix[${qR + 1}] - prefix[${qL}] = ${prefix[qR + 1]} - ${prefix[qL]} = ${sum}.`,
    qR + 1, 'final', [8], { queryResolved: true, leftVal: prefix[qL], rightVal: prefix[qR + 1] }
  ));

  return steps;
}

const PrefixSumVisualizer: React.FC = () => {
  const [arr, setArr] = useState<number[]>(DEFAULT_ARRAY);
  const [qL, setQL] = useState(1);
  const [qR, setQR] = useState(3);
  const [language, setLanguage] = useState<Language>('python');
  const { isDark } = useAppTheme();

  const { setSteps, steps, currentStep, reset } = useAnimationStore();

  const reinitialize = useCallback((newArr: number[], newL: number, newR: number) => {
    reset();
    setArr(newArr);
    const newSteps = generatePrefixSumSteps(newArr, newL, newR);
    setSteps(newSteps);
  }, [reset, setSteps]);

  React.useEffect(() => {
    reinitialize(arr, qL, qR);
  }, []);

  const handleRandom = () => {
    const newArr = Array.from({ length: 5 }, () => Math.floor(Math.random() * 9) + 1);
    setQL(1);
    setQR(3);
    reinitialize(newArr, 1, 3);
  };

  const currentStepData = steps[currentStep] || null;
  const buildIdx = currentStepData?.variables.max_sum ?? -1; // current index built
  const activeBuildVal = currentStepData?.variables.window_sum ?? 0;
  const isQueryActive = (currentStepData?.variables as any)?.queryResolved ?? false;

  // Prefix values list up to current step
  const n = arr.length;
  const prefixValues = [0];
  let acc = 0;
  for (let i = 0; i < n; i++) {
    acc += arr[i];
    prefixValues.push(acc);
  }

  const querySum = currentStepData?.windowSum ?? 0;

  return (
    <Stack spacing={3}>
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
              🎮 Prefix Sum Controls
            </Typography>
            <Button
              onClick={handleRandom}
              variant="outlined"
              size="small"
              sx={{ borderRadius: 2, fontSize: '0.75rem', fontWeight: 600 }}
            >
              Random Array
            </Button>
          </Box>

          {/* Range selectors */}
          <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
              SELECT RANGE QUERY LIMITS [L, R]
            </Typography>
            <Slider
              value={[qL, qR]}
              onChange={(_, value) => {
                const [l, r] = value as number[];
                setQL(l);
                setQR(r);
                reinitialize(arr, l, r);
              }}
              min={0}
              max={arr.length - 1}
              valueLabelDisplay="auto"
              marks
              sx={{ maxWidth: 300, ml: 1 }}
            />
            <Typography variant="body2" sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
              Query Range: <span style={{ color: '#3B82F6' }}>[{qL}..{qR}]</span>
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Visual representation */}
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
        <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Original Array */}
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', mb: 1.5 }}>
              ORIGINAL ARRAY
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              {arr.map((val, idx) => {
                const isInQuery = isQueryActive && idx >= qL && idx <= qR;
                return (
                  <Box
                    key={idx}
                    component={motion.div}
                    animate={{
                      borderColor: isInQuery ? '#3B82F6' : isDark ? '#334155' : '#E2E8F0',
                      backgroundColor: isInQuery ? 'rgba(59,130,246,0.12)' : isDark ? '#111A2E' : '#FFFFFF',
                    }}
                    sx={{
                      width: 50,
                      height: 50,
                      border: '2px solid',
                      borderRadius: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '1.1rem',
                      fontFamily: '"JetBrains Mono", monospace',
                    }}
                  >
                    {val}
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* Prefix Array */}
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', mb: 1.5 }}>
              PREFIX SUM ARRAY (N + 1)
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              {prefixValues.map((val, idx) => {
                const isBuilt = idx <= buildIdx + 1;
                const isQLimit = isQueryActive && idx === qL;
                const isRLimit = isQueryActive && idx === qR + 1;

                let border = isDark ? '#334155' : '#E2E8F0';
                let bg = isDark ? '#111A2E' : '#FFFFFF';
                if (isQLimit) {
                  border = '#EF4444';
                  bg = 'rgba(239,68,68,0.12)';
                } else if (isRLimit) {
                  border = '#22C55E';
                  bg = 'rgba(34,197,94,0.12)';
                } else if (isBuilt && idx > 0) {
                  border = '#8B5CF6';
                  bg = 'rgba(139,92,246,0.06)';
                }

                return (
                  <Box
                    key={idx}
                    component={motion.div}
                    animate={{ borderColor: border, backgroundColor: bg }}
                    sx={{
                      width: 50,
                      height: 50,
                      border: '2px solid',
                      borderRadius: 2.5,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '1.1rem',
                      fontFamily: '"JetBrains Mono", monospace',
                      opacity: isBuilt ? 1 : 0.25,
                    }}
                  >
                    <Typography variant="caption" sx={{ fontSize: '0.55rem', opacity: 0.5 }}>[{idx}]</Typography>
                    {val}
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* Query result box */}
          {isQueryActive && (
            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, display: 'flex', alignItems: 'center', gap: 2, border: '1px solid rgba(59,130,246,0.3)', bgcolor: 'rgba(59,130,246,0.02)' }}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.disabled' }}>QUERY RESULT FORMULA</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', color: 'primary.main', mt: 0.5 }}>
                  prefix[{qR + 1}] - prefix[{qL}] = {prefixValues[qR + 1]} - {prefixValues[qL]} = {querySum}
                </Typography>
              </Box>
            </Paper>
          )}
        </CardContent>
      </Card>

      <AnimationControls />

      <CodeVisualizer
        language={language}
        onLanguageChange={setLanguage}
        step={currentStepData}
      />
    </Stack>
  );
};

export default PrefixSumVisualizer;
