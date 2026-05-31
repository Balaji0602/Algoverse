import React from 'react';
import { Box, Typography, Card, CardContent, Chip, Stack, Grid } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import type { SlidingWindowStep } from '../../types';
import { useAnimationStore } from '../../store/animationStore';
import { useAppTheme } from '../../theme';

interface StepNarratorProps {
  steps: SlidingWindowStep[];
}

const StepNarrator: React.FC<StepNarratorProps> = ({ steps }) => {
  const { currentStep } = useAnimationStore();
  const { isDark } = useAppTheme();
  const step = steps[currentStep];

  const getStepIcon = () => {
    if (!step) return '📋';
    switch (step.operation) {
      case 'init': return '🚀';
      case 'highlight': return '🔍';
      case 'remove': return '🗑️';
      case 'add': return '➕';
      case 'slide': return '→';
      case 'update-max': return '🎉';
      case 'final': return '✅';
      default: return '📋';
    }
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        overflow: 'hidden',
        background: isDark ? '#1E293B' : '#F8FAFC',
        border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2.5,
          py: 2,
          borderBottom: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
          background: isDark ? '#111A2E' : '#FFFFFF',
        }}
      >
        <MessageSquare size={16} style={{ color: isDark ? '#3B82F6' : '#2563EB' }} />
        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
          Step Narrator
        </Typography>
        <Chip
          label={`${currentStep + 1}/${steps.length}`}
          size="small"
          sx={{
            ml: 'auto',
            height: 20,
            fontSize: '0.7rem',
            fontWeight: 700,
            background: isDark ? 'rgba(59, 130, 246, 0.15)' : 'rgba(37, 99, 235, 0.06)',
            color: isDark ? '#60A5FA' : '#2563EB',
          }}
        />
      </Box>

      {/* Current Step Content */}
      <CardContent sx={{ p: 3 }}>
        <AnimatePresence mode="wait">
          <Box
            key={currentStep}
            component={motion.div}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 3.5 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: 2.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                  flexShrink: 0,
                  background: isDark ? '#111A2E' : '#FFFFFF',
                  border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                  boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                }}
              >
                {getStepIcon()}
              </Box>
              <Typography
                variant="body2"
                sx={{
                  color: 'text.primary',
                  fontWeight: 500,
                  lineHeight: 1.6,
                  whiteSpace: 'pre-line',
                  mt: 0.5,
                }}
              >
                {step?.description || 'Click Play to start the animation'}
              </Typography>
            </Box>
          </Box>
        </AnimatePresence>

        {/* Live Variables */}
        {step && step.operation !== 'init' && (
          <Box
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}
          >
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                color: 'text.secondary',
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                mb: 0.5,
              }}
            >
              Live Variables
            </Typography>

            <Grid container spacing={1.5}>
              {[
                { name: 'window_sum', value: step.variables.window_sum, color: isDark ? '#3B82F6' : '#2563EB' },
                { name: 'max_sum', value: step.variables.max_sum, color: isDark ? '#F59E0B' : '#D97706' },
                { name: 'left', value: step.variables.left, color: isDark ? '#8B5CF6' : '#7C3AED' },
                { name: 'right', value: step.variables.right, color: isDark ? '#06B6D4' : '#0891B2' },
              ].map(v => (
                <Grid size={{ xs: 6 }} key={v.name}>
                  <Box
                    component={motion.div}
                    key={`${v.name}-${v.value}`}
                    initial={{ scale: 0.96, opacity: 0.8 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      px: 2,
                      py: 1.25,
                      borderRadius: 2.5,
                      background: isDark ? '#111A2E' : '#FFFFFF',
                      border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 600,
                      }}
                    >
                      {v.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: v.color,
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 700,
                      }}
                    >
                      {v.value}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </CardContent>

      {/* Step Timeline */}
      <Box sx={{ borderTop: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`, background: isDark ? 'rgba(17, 26, 46, 0.3)' : 'rgba(255, 255, 255, 0.5)' }}>
        <Box sx={{ p: 2.5 }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: 'text.secondary',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              display: 'block',
              mb: 1.5,
            }}
          >
            All Steps Trace
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              maxHeight: 180,
              overflowY: 'auto',
              pr: 0.5,
              // Custom Scrollbar styles
              '&::-webkit-scrollbar': {
                width: 5,
              },
              '&::-webkit-scrollbar-track': {
                background: 'transparent',
              },
              '&::-webkit-scrollbar-thumb': {
                borderRadius: 99,
                background: isDark ? '#334155' : '#CBD5E1',
              },
            }}
          >
            {steps.map((s, i) => {
              const isCurrent = currentStep === i;
              const isPassed = currentStep > i;
              return (
                <Box
                  key={i}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    px: 1.5,
                    py: 1,
                    borderRadius: 2.5,
                    transition: 'all 0.2s',
                    background: isCurrent
                      ? isDark
                        ? 'rgba(59, 130, 246, 0.12)'
                        : 'rgba(37, 99, 235, 0.05)'
                      : 'transparent',
                    border: `1px solid ${
                      isCurrent
                        ? isDark
                          ? 'rgba(59, 130, 246, 0.25)'
                          : 'rgba(37, 99, 235, 0.15)'
                        : 'transparent'
                    }`,
                  }}
                >
                  <Box
                    sx={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      flexShrink: 0,
                      background: isPassed
                        ? (isDark ? '#22C55E' : '#16A34A')
                        : isCurrent
                        ? 'primary.main'
                        : isDark
                        ? '#111A2E'
                        : '#E2E8F0',
                      color: isPassed || isCurrent ? '#FFFFFF' : 'text.secondary',
                      border: isPassed || isCurrent ? 'none' : `1px solid ${isDark ? '#334155' : '#CBD5E1'}`,
                    }}
                  >
                    {isPassed ? '✓' : i + 1}
                  </Box>
                  <Typography
                    variant="caption"
                    noWrap
                    sx={{
                      fontWeight: isCurrent ? 700 : 500,
                      color: isCurrent ? 'text.primary' : 'text.secondary',
                    }}
                  >
                    {s.description.split('\n')[0]}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Card>
  );
};

export default StepNarrator;
