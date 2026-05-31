import React from 'react';
import { Box, Typography, Button, IconButton, LinearProgress, Stack, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import {
  Play, Pause, RotateCcw, ChevronRight, ChevronLeft
} from 'lucide-react';
import { useAnimationStore } from '../../../store/animationStore';
import { useAppTheme } from '../../../theme';
import type { AnimationSpeed } from '../../../types';

const SPEEDS: { label: string; value: AnimationSpeed }[] = [
  { label: '0.5×', value: 0.5 },
  { label: '1×', value: 1 },
  { label: '2×', value: 2 },
  { label: '4×', value: 4 },
];

const AnimationControls: React.FC = () => {
  const {
    isPlaying, isPaused, currentStep, totalSteps, speed,
    play, pause, resume, reset, nextStep, prevStep, setSpeed,
  } = useAnimationStore();
  const { isDark } = useAppTheme();

  const progressPct = totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <Box
      sx={{
        borderRadius: 4,
        p: 3,
        background: isDark ? '#1E293B' : '#F8FAFC',
        border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
      }}
    >
      {/* Progress bar */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            Step {currentStep + 1} of {totalSteps || 1}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}>
            {Math.round(progressPct)}%
          </Typography>
        </Box>
        <Box
          sx={{
            height: 8,
            borderRadius: 4,
            background: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <Box
            component={motion.div}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            sx={{
              height: '100%',
              borderRadius: 4,
              background: isDark
                ? 'linear-gradient(90deg, #3B82F6 0%, #8B5CF6 100%)'
                : 'linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)',
            }}
          />
        </Box>
        {/* Step dots */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1.5, px: 0.5 }}>
          {Array.from({ length: Math.min(totalSteps, 12) }).map((_, i) => {
            const stepIdx = Math.floor((i / Math.min(totalSteps, 12)) * totalSteps);
            const isCompleted = currentStep >= stepIdx;
            return (
              <Box
                key={i}
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  transition: 'all 0.25s ease',
                  background: isCompleted
                    ? (isDark ? '#3B82F6' : '#2563EB')
                    : (isDark ? '#334155' : '#E2E8F0'),
                  transform: isCompleted ? 'scale(1.1)' : 'none',
                }}
              />
            );
          })}
        </Box>
      </Box>

      {/* Control Buttons */}
      <Box sx={{ display: 'flex', itemsCenter: 'center', justifyContent: 'center', gap: 2, mb: 3 }}>
        {/* Prev Step */}
        <Tooltip title="Previous Step">
          <span>
            <IconButton
              onClick={prevStep}
              disabled={currentStep === 0 || isPlaying}
              component={motion.button}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2.5,
                border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                background: isDark ? '#111A2E' : '#FFFFFF',
                color: 'text.secondary',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                '&:hover': {
                  background: isDark ? '#1E293B' : '#F1F5F9',
                },
                '&.Mui-disabled': {
                  opacity: 0.4,
                  color: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
                },
              }}
              id="btn-prev-step"
            >
              <ChevronLeft size={20} />
            </IconButton>
          </span>
        </Tooltip>

        {/* Reset */}
        <Tooltip title="Reset Visualizer">
          <span>
            <IconButton
              onClick={reset}
              component={motion.button}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2.5,
                border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                background: isDark ? '#111A2E' : '#FFFFFF',
                color: 'text.secondary',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                '&:hover': {
                  background: isDark ? '#1E293B' : '#F1F5F9',
                },
              }}
              id="btn-reset"
            >
              <RotateCcw size={18} />
            </IconButton>
          </span>
        </Tooltip>

        {/* Play / Pause / Resume */}
        {!isPlaying ? (
          <Button
            onClick={isPaused ? resume : play}
            component={motion.button}
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(59,130,246,0.45)' }}
            whileTap={{ scale: 0.95 }}
            variant="contained"
            sx={{
              width: 56,
              height: 56,
              minWidth: 56,
              borderRadius: 3.5,
              p: 0,
              background: isDark
                ? 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)'
                : 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)',
              boxShadow: '0 4px 14px rgba(37,99,235,0.25)',
              color: '#FFFFFF',
            }}
            id="btn-play"
          >
            <Play size={24} fill="white" />
          </Button>
        ) : (
          <Button
            onClick={pause}
            component={motion.button}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            variant="contained"
            sx={{
              width: 56,
              height: 56,
              minWidth: 56,
              borderRadius: 3.5,
              p: 0,
              background: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
              boxShadow: '0 4px 14px rgba(239,68,68,0.25)',
              color: '#FFFFFF',
            }}
            id="btn-pause"
          >
            <Pause size={24} fill="white" />
          </Button>
        )}

        {/* Next Step */}
        <Tooltip title="Next Step">
          <span>
            <IconButton
              onClick={nextStep}
              disabled={currentStep >= totalSteps - 1 || isPlaying}
              component={motion.button}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2.5,
                border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                background: isDark ? '#111A2E' : '#FFFFFF',
                color: 'text.secondary',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                '&:hover': {
                  background: isDark ? '#1E293B' : '#F1F5F9',
                },
                '&.Mui-disabled': {
                  opacity: 0.4,
                  color: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
                },
              }}
              id="btn-next-step"
            >
              <ChevronRight size={20} />
            </IconButton>
          </span>
        </Tooltip>
      </Box>

      {/* Status indicator */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            px: 2.5,
            py: 1,
            borderRadius: 5,
            background: isDark ? '#111A2E' : '#FFFFFF',
            border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
          }}
        >
          {isPlaying ? (
            <>
              <Box
                component={motion.div}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: isDark ? '#22C55E' : '#16A34A',
                }}
              />
              <Typography variant="caption" sx={{ fontWeight: 700, color: isDark ? '#4ADE80' : '#16A34A' }}>
                Playing Visualization...
              </Typography>
            </>
          ) : isPaused ? (
            <>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: isDark ? '#FBBF24' : '#F59E0B',
                }}
              />
              <Typography variant="caption" sx={{ fontWeight: 700, color: isDark ? '#FBBF24' : '#B45309' }}>
                Paused
              </Typography>
            </>
          ) : (
            <>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'text.disabled',
                }}
              />
              <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                {currentStep === 0 ? 'Ready — Press Play' : 'Execution Stopped'}
              </Typography>
            </>
          )}
        </Box>
      </Box>

      {/* Speed Control */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 1.5, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Animation Speed
        </Typography>
        <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center' }}>
          {SPEEDS.map(s => {
            const isSelected = speed === s.value;
            return (
              <Button
                key={s.value}
                onClick={() => setSpeed(s.value)}
                component={motion.button}
                whileTap={{ scale: 0.94 }}
                variant="outlined"
                sx={{
                  px: 2,
                  py: 0.5,
                  borderRadius: 2,
                  borderWidth: 1.5,
                  minWidth: 56,
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  borderColor: isSelected ? 'primary.main' : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                  backgroundColor: isSelected ? (isDark ? 'rgba(59,130,246,0.12)' : 'rgba(37,99,235,0.04)') : 'transparent',
                  color: isSelected ? 'primary.main' : 'text.secondary',
                  '&:hover': {
                    borderWidth: 1.5,
                    borderColor: 'primary.main',
                    backgroundColor: isSelected ? (isDark ? 'rgba(59,130,246,0.18)' : 'rgba(37,99,235,0.08)') : isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
                  },
                }}
                id={`btn-speed-${s.label}`}
              >
                {s.label}
              </Button>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default AnimationControls;
