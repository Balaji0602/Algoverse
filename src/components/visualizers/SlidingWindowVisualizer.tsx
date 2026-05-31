import React, { useState, useCallback } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Input, IconButton, LinearProgress, Stack, Chip } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimationStore } from '../../store/animationStore';
import { generateSlidingWindowSteps, INTERVIEW_EXAMPLES, generateRandomArray } from '../../utils/slidingWindow';
import SlidingWindowArray from './SlidingWindowArray';
import AnimationControls from './controls/AnimationControls';
import StepNarrator from './StepNarrator';
import CodeVisualizer from './CodeVisualizer';
import type { Language } from '../../types';
import { Shuffle, BookOpen, Minus, Plus } from 'lucide-react';
import { useAppTheme } from '../../theme';

const DEFAULT_ARRAY = [2, 1, 5, 1, 3, 2];
const DEFAULT_K = 3;

const SlidingWindowVisualizer: React.FC = () => {
  const [arr, setArr] = useState<number[]>(DEFAULT_ARRAY);
  const [k, setK] = useState(DEFAULT_K);
  const [editingCell, setEditingCell] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [language, setLanguage] = useState<Language>('python');
  const [showCode, setShowCode] = useState(true);
  const { isDark } = useAppTheme();

  const { setSteps, steps, currentStep, reset } = useAnimationStore();

  // Generate steps whenever array or k changes
  const reinitialize = useCallback((newArr: number[], newK: number) => {
    reset();
    const newSteps = generateSlidingWindowSteps(newArr, newK);
    setSteps(newSteps);
  }, [reset, setSteps]);

  // Initialize on mount
  React.useEffect(() => {
    reinitialize(arr, k);
  }, []);

  const handleCellEdit = (index: number, value: string) => {
    const num = parseInt(value);
    if (!isNaN(num) && num >= -99 && num <= 99) {
      const newArr = [...arr];
      newArr[index] = num;
      setArr(newArr);
      reinitialize(newArr, k);
    }
    setEditingCell(null);
  };

  const handleKChange = (newK: number) => {
    if (newK < 1 || newK > arr.length) return;
    setK(newK);
    reinitialize(arr, newK);
  };

  const handleRandomArray = () => {
    const newArr = generateRandomArray(6, 1, 9);
    setArr(newArr);
    reinitialize(newArr, Math.min(k, newArr.length));
  };

  const handleInterviewExample = (idx: number) => {
    const ex = INTERVIEW_EXAMPLES[idx];
    setArr(ex.arr);
    setK(ex.k);
    reinitialize(ex.arr, ex.k);
  };

  const currentStepData = steps[currentStep] || null;

  // Stats to display
  const stats = currentStepData ? [
    { label: 'Current Sum', value: currentStepData.variables.window_sum, color: isDark ? '#3B82F6' : '#2563EB' },
    { label: 'Max Sum', value: currentStepData.variables.max_sum, color: isDark ? '#F59E0B' : '#D97706' },
    { label: 'Window [L, R]', value: `[${currentStepData.variables.left}, ${currentStepData.variables.right}]`, color: isDark ? '#8B5CF6' : '#7C3AED' },
    { label: 'Operations', value: currentStep, color: isDark ? '#22C55E' : '#16A34A' },
  ] : [
    { label: 'Current Sum', value: '-', color: isDark ? '#3B82F6' : '#2563EB' },
    { label: 'Max Sum', value: '-', color: isDark ? '#F59E0B' : '#D97706' },
    { label: 'Window [L, R]', value: '-', color: isDark ? '#8B5CF6' : '#7C3AED' },
    { label: 'Operations', value: 0, color: isDark ? '#22C55E' : '#16A34A' },
  ];

  return (
    <Stack spacing={3}>
      {/* Interactive Controls */}
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mb: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
              🎮 Interactive Controls
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, ml: 'auto', flexWrap: 'wrap' }}>
              {INTERVIEW_EXAMPLES.map((ex, i) => (
                <Button
                  key={i}
                  onClick={() => handleInterviewExample(i)}
                  component={motion.button}
                  whileTap={{ scale: 0.96 }}
                  variant="outlined"
                  size="small"
                  startIcon={<BookOpen size={13} />}
                  sx={{
                    borderRadius: 2,
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                    color: 'text.secondary',
                    background: isDark ? '#111A2E' : '#FFFFFF',
                    '&:hover': {
                      borderColor: 'primary.main',
                      background: isDark ? '#1E293B' : '#F1F5F9',
                    },
                  }}
                >
                  {ex.label}
                </Button>
              ))}
              <Button
                onClick={handleRandomArray}
                component={motion.button}
                whileTap={{ scale: 0.96 }}
                variant="outlined"
                size="small"
                startIcon={<Shuffle size={13} />}
                sx={{
                  borderRadius: 2,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderColor: isDark ? 'rgba(139,92,246,0.3)' : 'rgba(124,58,237,0.2)',
                  color: isDark ? '#A78BFA' : '#7C3AED',
                  background: isDark ? 'rgba(139,92,246,0.06)' : 'rgba(124,58,237,0.02)',
                  '&:hover': {
                    borderColor: 'secondary.main',
                    background: isDark ? 'rgba(139,92,246,0.12)' : 'rgba(124,58,237,0.06)',
                  },
                }}
              >
                Random
              </Button>
            </Box>
          </Box>

          {/* Array editor */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mb: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary', minWidth: 60 }}>
              Array:
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              {arr.map((val, i) => (
                <Box key={i} sx={{ position: 'relative' }}>
                  {editingCell === i ? (
                    <Input
                      autoFocus
                      value={editValue}
                      onChange={e => setEditValue(e.target.value)}
                      onBlur={() => handleCellEdit(i, editValue)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') handleCellEdit(i, editValue);
                        if (e.key === 'Escape') setEditingCell(null);
                      }}
                      sx={{
                        width: 48,
                        height: 40,
                        textAlign: 'center',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        borderRadius: 2,
                        border: '2px solid',
                        borderColor: 'primary.main',
                        background: isDark ? 'rgba(59,130,246,0.15)' : 'rgba(37,99,235,0.06)',
                        color: isDark ? '#60A5FA' : '#2563EB',
                        fontFamily: '"JetBrains Mono", monospace',
                        '& input': { textAlign: 'center', p: 0 },
                        '&:before, &:after': { display: 'none' },
                      }}
                    />
                  ) : (
                    <Button
                      onClick={() => { setEditingCell(i); setEditValue(String(val)); }}
                      component={motion.button}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      variant="outlined"
                      sx={{
                        width: 48,
                        height: 40,
                        minWidth: 48,
                        borderRadius: 2,
                        fontWeight: 700,
                        borderColor: isDark ? '#334155' : '#E2E8F0',
                        color: 'text.secondary',
                        background: isDark ? '#111A2E' : '#FFFFFF',
                        fontFamily: '"JetBrains Mono", monospace',
                        '&:hover': {
                          borderColor: 'primary.main',
                          color: 'primary.main',
                        },
                      }}
                    >
                      {val}
                    </Button>
                  )}
                </Box>
              ))}
            </Box>
          </Box>

          {/* Window size control */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary', minWidth: 60 }}>
              Size (k):
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                onClick={() => handleKChange(k - 1)}
                disabled={k <= 1}
                component={motion.button}
                whileTap={{ scale: 0.9 }}
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 2,
                  border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                  background: isDark ? '#111A2E' : '#FFFFFF',
                  color: 'text.secondary',
                  '&.Mui-disabled': {
                    opacity: 0.35,
                    color: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
                  },
                }}
              >
                <Minus size={13} />
              </IconButton>
              <Box
                sx={{
                  width: 44,
                  height: 32,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  background: isDark ? 'rgba(59,130,246,0.15)' : 'rgba(37,99,235,0.06)',
                  color: 'primary.main',
                  fontFamily: '"JetBrains Mono", monospace',
                }}
              >
                {k}
              </Box>
              <IconButton
                onClick={() => handleKChange(k + 1)}
                disabled={k >= arr.length}
                component={motion.button}
                whileTap={{ scale: 0.9 }}
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 2,
                  border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                  background: isDark ? '#111A2E' : '#FFFFFF',
                  color: 'text.secondary',
                  '&.Mui-disabled': {
                    opacity: 0.35,
                    color: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
                  },
                }}
              >
                <Plus size={13} />
              </IconButton>
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic', ml: 1 }}>
              (max: {arr.length})
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Visualization Area */}
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif', mb: 3 }}>
            🪟 Visualization Panel
          </Typography>

          {/* Array visualizer */}
          <Box sx={{ overflowX: 'auto', pb: 2, mb: 4 }}>
            <SlidingWindowArray arr={arr} step={currentStepData} />
          </Box>

          {/* Stats Grid */}
          <Grid container spacing={2}>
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
                  <AnimatePresence mode="wait">
                    <Typography
                      component={motion.div}
                      key={String(stat.value)}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 10, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      variant="h5"
                      sx={{
                        fontWeight: 800,
                        color: stat.color,
                        fontFamily: '"JetBrains Mono", monospace',
                        mb: 0.5,
                      }}
                    >
                      {stat.value}
                    </Typography>
                  </AnimatePresence>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Complexity Meter progress bar */}
          <Box
            sx={{
              mt: 3,
              p: 2.5,
              borderRadius: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              background: isDark ? '#111A2E' : '#FFFFFF',
              border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  Algorithm Execution Progress
                </Typography>
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700 }}>
                  O(n) - Linear Time
                </Typography>
              </Box>
              <Box sx={{ height: 6, borderRadius: 3, background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <Box
                  component={motion.div}
                  animate={{ width: `${(currentStep / Math.max(steps.length - 1, 1)) * 100}%` }}
                  transition={{ duration: 0.3 }}
                  sx={{
                    height: '100%',
                    background: isDark
                      ? 'linear-gradient(90deg, #3B82F6 0%, #22C55E 100%)'
                      : 'linear-gradient(90deg, #2563EB 0%, #16A34A 100%)',
                  }}
                />
              </Box>
            </Box>

            <Chip
              label={`${currentStep}/${Math.max(steps.length - 1, 0)} ops`}
              size="small"
              sx={{
                height: 28,
                px: 1,
                fontSize: '0.75rem',
                fontWeight: 700,
                background: isDark ? 'rgba(34,197,94,0.15)' : 'rgba(22,163,74,0.06)',
                color: isDark ? '#4ADE80' : '#16A34A',
                border: `1px solid rgba(${isDark ? '34,197,94,0.2' : '22,163,74,0.1'})`,
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Control Panel Component */}
      <AnimationControls />

      {/* Code Visualizer Panel */}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
            💻 Code Execution Visualizer
          </Typography>
          <Button
            onClick={() => setShowCode(!showCode)}
            variant="outlined"
            size="small"
            sx={{
              ml: 'auto',
              borderRadius: 2,
              borderColor: isDark ? '#334155' : '#E2E8F0',
              color: 'text.secondary',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'none',
              background: isDark ? '#111A2E' : '#FFFFFF',
              '&:hover': {
                borderColor: 'primary.main',
                background: isDark ? '#1E293B' : '#F1F5F9',
              },
            }}
          >
            {showCode ? 'Hide Code' : 'Show Code'}
          </Button>
        </Box>

        <AnimatePresence>
          {showCode && (
            <Box
              component={motion.div}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              sx={{ overflow: 'hidden' }}
            >
              <CodeVisualizer
                language={language}
                onLanguageChange={setLanguage}
                step={currentStepData}
              />
            </Box>
          )}
        </AnimatePresence>
      </Box>
    </Stack>
  );
};

export default SlidingWindowVisualizer;
