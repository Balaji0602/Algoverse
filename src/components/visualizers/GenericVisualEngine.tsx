import React, { useState, useEffect, useCallback } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Stack, Paper, Chip, Divider } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimationStore } from '../../store/animationStore';
import AnimationControls from './controls/AnimationControls';
import CodeVisualizer from './CodeVisualizer';
import type { SlidingWindowStep, Language } from '../../types';
import { useAppTheme } from '../../theme';
import { Play, Sparkles } from 'lucide-react';

interface GenericVisualEngineProps {
  patternId: string;
}

export function generateGenericSteps(patternId: string): SlidingWindowStep[] {
  const steps: SlidingWindowStep[] = [];
  let stepIdx = 0;

  const makeStep = (desc: string, l: number, r: number, lines: number[], extra = {}): SlidingWindowStep => ({
    step: stepIdx++,
    description: desc,
    windowStart: l,
    windowEnd: r,
    windowSum: 0,
    maxSum: 0,
    operation: 'highlight',
    highlightedCodeLines: { python: lines, javascript: lines, java: lines, cpp: lines },
    variables: { window_sum: l, max_sum: r, left: l, right: r, ...extra }
  });

  if (patternId.includes('reversal') || patternId.includes('linked-list')) {
    steps.push(makeStep("Initialize list pointers. Prev = Null, Curr = Head node [1].", 1, 0, [1], { prev: 'Null', curr: '1', next: '2' }));
    steps.push(makeStep("Anchor Next pointer to successor: Next = Curr.next = Node [2].", 1, 2, [3], { prev: 'Null', curr: '1', next: '2' }));
    steps.push(makeStep("🔄 Reverse link direction: set Curr.next = Prev (points Node [1] back to Null).", 1, 2, [4], { prev: 'Null', curr: '1 (reversed)', next: '2' }));
    steps.push(makeStep("Shift Prev pointer forward: Prev = Curr = Node [1].", 1, 2, [5], { prev: '1', curr: '1', next: '2' }));
    steps.push(makeStep("Shift Curr pointer forward: Curr = Next = Node [2]. Ready for next segment loop.", 2, 3, [6], { prev: '1', curr: '2', next: '3' }));
    steps.push(makeStep("✅ Pointer Reversal completed perfectly! Entire list is inverted in O(n) runtime.", 4, 0, [], { completed: true }));
  } else if (patternId.includes('tree') || patternId.includes('dfs') || patternId.includes('bfs')) {
    steps.push(makeStep("Traversal initiated from Root Node [A] at Level 0.", 0, 0, [2], { activeNode: 'A', visited: '["A"]' }));
    steps.push(makeStep("Queue/Stack evaluation: pop Node [A], enqueue/push children [B, C].", 0, 1, [3], { activeNode: 'A', visited: '["A"]', buffer: '["B", "C"]' }));
    steps.push(makeStep("Explore Left branch segment: visit Node [B] at Level 1.", 1, 1, [4], { activeNode: 'B', visited: '["A", "B"]', buffer: '["C"]' }));
    steps.push(makeStep("Explore Right branch segment: visit Node [C] at Level 1.", 1, 2, [5], { activeNode: 'C', visited: '["A", "B", "C"]', buffer: '[]' }));
    steps.push(makeStep("✅ Level-order scan sweep complete! Visited list is [A, B, C].", 2, 2, [], { completed: true, visited: '["A", "B", "C"]' }));
  } else if (patternId.includes('search')) {
    steps.push(makeStep("Scan segment boundaries: Low = index 0, High = index 5.", 0, 5, [1], { low: 0, high: 5, mid: 2 }));
    steps.push(makeStep("Evaluate middle index: Mid = Low + (High-Low)/2 = index 2. arr[mid] = 4.", 0, 5, [3], { low: 0, high: 5, mid: 2, val: 4 }));
    steps.push(makeStep("arr[mid] (4) < target (8). Since array is sorted, eliminate left half. Shift Low = Mid + 1 = 3.", 3, 5, [6], { low: 3, high: 5, mid: 4, val: 8 }));
    steps.push(makeStep("🎉 Match found at index 4! arr[4] matches target sum.", 4, 4, [4], { low: 3, high: 5, mid: 4, val: 8, completed: true }));
  } else {
    // Dynamic Programming / General default mock steps
    steps.push(makeStep("Initialize recursive DP State memoization table.", 0, 0, [1], { memo: '{}' }));
    steps.push(makeStep("Subproblem call: evaluate fib(3). Mismatch in memo table (cache miss).", 3, 0, [2], { memo: '{}', evaluating: 'fib(3)' }));
    steps.push(makeStep("Solve subproblem: fib(2) = 1, fib(1) = 1. Store fib(3) = 2 in memo.", 3, 2, [3], { memo: '{"3": 2}', evaluating: 'fib(3)' }));
    steps.push(makeStep("🚀 Memo table HIT! Re-evaluating fib(3) pulls value 2 instantly from cache.", 3, 2, [1], { memo: '{"3": 2}', cacheHit: true }));
    steps.push(makeStep("✅ Computation completed using memoization in optimal runtime.", 3, 2, [], { completed: true, memo: '{"3": 2}' }));
  }

  return steps;
}

const GenericVisualEngine: React.FC<GenericVisualEngineProps> = ({ patternId }) => {
  const { isDark } = useAppTheme();
  const { setSteps, steps, currentStep, reset } = useAnimationStore();
  const [language, setLanguage] = useState<Language>('python');

  const reinitialize = useCallback(() => {
    reset();
    const newSteps = generateGenericSteps(patternId);
    setSteps(newSteps);
  }, [patternId, reset, setSteps]);

  useEffect(() => {
    reinitialize();
  }, [patternId]);

  const currentStepData = steps[currentStep] || null;
  const variables = (currentStepData?.variables || {}) as any;

  // Custom visual components depending on category
  const renderVisualScene = () => {
    if (patternId.includes('reversal') || patternId.includes('linked-list')) {
      const nodes = [1, 2, 3, 4];
      const activeIdx = (variables.curr) ? parseInt(variables.curr) : 1;
      const isCompleted = variables.completed ?? false;

      return (
        <Stack spacing={4} sx={{ width: '100%', alignItems: 'center', py: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            {nodes.map(node => {
              const isActive = !isCompleted && node === activeIdx;
              const isReversed = isCompleted || node < activeIdx;

              return (
                <React.Fragment key={node}>
                  {node > 1 && (
                    <Typography
                      component={motion.span}
                      animate={{
                        rotate: isReversed ? 180 : 0,
                        color: isReversed ? '#8B5CF6' : 'text.disabled',
                      }}
                      sx={{ fontSize: '1.5rem', fontWeight: 800 }}
                    >
                      →
                    </Typography>
                  )}
                  <Box
                    component={motion.div}
                    animate={{
                      scale: isActive ? 1.1 : 1,
                      borderColor: isActive ? '#3B82F6' : isReversed ? '#8B5CF6' : isDark ? '#334155' : '#E2E8F0',
                      backgroundColor: isActive ? 'rgba(59,130,246,0.12)' : isReversed ? 'rgba(139,92,246,0.1)' : isDark ? '#111A2E' : '#FFFFFF',
                    }}
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      border: '2px solid',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      color: isActive ? '#3B82F6' : isReversed ? '#A78BFA' : 'text.primary',
                    }}
                  >
                    {node}
                  </Box>
                </React.Fragment>
              );
            })}
          </Box>

          <Stack direction="row" spacing={3}>
            <Chip label={`Prev: ${variables.prev ?? '-'}`} color="secondary" size="small" variant="outlined" />
            <Chip label={`Curr: ${variables.curr ?? '-'}`} color="primary" size="small" variant="outlined" />
            <Chip label={`Next: ${variables.next ?? '-'}`} color="warning" size="small" variant="outlined" />
          </Stack>
        </Stack>
      );
    }

    if (patternId.includes('tree') || patternId.includes('dfs') || patternId.includes('bfs')) {
      const activeNode = variables.activeNode ?? '';
      const visitedList: string[] = variables.visited ? JSON.parse(variables.visited) : [];
      const buffer = variables.buffer ?? '';

      return (
        <Stack spacing={4} sx={{ width: '100%', alignItems: 'center', py: 4 }}>
          {/* Custom Mini Binary Tree Layout */}
          <Box sx={{ position: 'relative', height: 160, width: 260 }}>
            {/* Root Node */}
            <Box
              component={motion.div}
              animate={{
                borderColor: activeNode === 'A' ? '#3B82F6' : visitedList.includes('A') ? '#22C55E' : '#E2E8F0',
                backgroundColor: activeNode === 'A' ? 'rgba(59,130,246,0.1)' : visitedList.includes('A') ? 'rgba(34,197,94,0.1)' : 'transparent',
              }}
              sx={{
                width: 44, height: 44, borderRadius: '50%', border: '2px solid', position: 'absolute', top: 10, left: 108,
                display: 'flex', alignItems: 'center', justifyContents: 'center', fontWeight: 800
              }}
            >
              <span style={{ margin: 'auto' }}>A</span>
            </Box>

            {/* Branch lines */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
              <line x1={130} y1={54} x2={74} y2={106} stroke={isDark ? '#334155' : '#CBD5E1'} strokeWidth={2} />
              <line x1={130} y1={54} x2={186} y2={106} stroke={isDark ? '#334155' : '#CBD5E1'} strokeWidth={2} />
            </svg>

            {/* Left Child Node */}
            <Box
              component={motion.div}
              animate={{
                borderColor: activeNode === 'B' ? '#3B82F6' : visitedList.includes('B') ? '#22C55E' : '#E2E8F0',
                backgroundColor: activeNode === 'B' ? 'rgba(59,130,246,0.1)' : visitedList.includes('B') ? 'rgba(34,197,94,0.1)' : 'transparent',
              }}
              sx={{
                width: 44, height: 44, borderRadius: '50%', border: '2px solid', position: 'absolute', top: 100, left: 50,
                display: 'flex', alignItems: 'center', justifyContents: 'center', fontWeight: 800
              }}
            >
              <span style={{ margin: 'auto' }}>B</span>
            </Box>

            {/* Right Child Node */}
            <Box
              component={motion.div}
              animate={{
                borderColor: activeNode === 'C' ? '#3B82F6' : visitedList.includes('C') ? '#22C55E' : '#E2E8F0',
                backgroundColor: activeNode === 'C' ? 'rgba(59,130,246,0.1)' : visitedList.includes('C') ? 'rgba(34,197,94,0.1)' : 'transparent',
              }}
              sx={{
                width: 44, height: 44, borderRadius: '50%', border: '2px solid', position: 'absolute', top: 100, left: 166,
                display: 'flex', alignItems: 'center', justifyContents: 'center', fontWeight: 800
              }}
            >
              <span style={{ margin: 'auto' }}>C</span>
            </Box>
          </Box>

          <Stack direction="row" spacing={3}>
            <Chip label={`Queue/Stack: ${buffer || '[]'}`} color="secondary" size="small" variant="outlined" />
            <Chip label={`Visited: ${JSON.stringify(visitedList)}`} color="success" size="small" variant="outlined" />
          </Stack>
        </Stack>
      );
    }

    // Default Dynamic Programming Scene
    const memoJSON = variables.memo ?? '{}';
    const evalState = variables.evaluating ?? '-';
    const hitAlert = variables.cacheHit ?? false;

    return (
      <Stack spacing={4} sx={{ width: '100%', alignItems: 'center', py: 4 }}>
        <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 1 }}>
          <Sparkles size={14} style={{ color: '#F59E0B' }} /> RECURSIVE SUBPROBLEM STATE
        </Typography>

        <Box sx={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
          {/* Subproblem frame */}
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, minWidth: 200, textAlign: 'center', position: 'relative' }}>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600 }}>ACTIVE SUBPROBLEM CALL</Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, fontFamily: '"JetBrains Mono", monospace', color: 'primary.main' }}>
              {evalState}
            </Typography>
            {hitAlert && (
              <Chip
                label="💥 MEMO CACHE HIT!"
                size="small"
                color="success"
                sx={{ position: 'absolute', top: -12, left: '20%', fontWeight: 700, fontSize: '0.65rem' }}
              />
            )}
          </Paper>

          {/* Memo dictionary */}
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, minWidth: 200 }}>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, display: 'block', mb: 1.5 }}>
              MEMOIZATION CACHE TABLE
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#10B981' }}>
              {memoJSON}
            </Typography>
          </Paper>
        </Box>
      </Stack>
    );
  };

  return (
    <Stack spacing={3}>
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, fontFamily: 'Poppins, sans-serif', mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            ⚡ Interactive Simulator: {patternId.toUpperCase().replace(/-/g, ' ')}
          </Typography>
          <Divider />
          {renderVisualScene()}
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

export default GenericVisualEngine;
