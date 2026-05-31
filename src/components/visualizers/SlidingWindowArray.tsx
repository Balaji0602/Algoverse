import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import type { SlidingWindowStep } from '../../types';
import { useAppTheme } from '../../theme';

interface ArrayBlockProps {
  value: number;
  index: number;
  step: SlidingWindowStep | null;
  isInWindow: boolean;
  isRemoving: boolean;
  isAdding: boolean;
}

const ArrayBlock: React.FC<ArrayBlockProps> = ({ value, index, step: _, isInWindow, isRemoving, isAdding }) => {
  const { isDark } = useAppTheme();

  const getStyle = () => {
    if (isRemoving) return {
      bg: 'rgba(239, 68, 68, 0.18)',
      border: `2px solid ${isDark ? 'rgba(239, 68, 68, 0.7)' : 'rgba(220, 38, 38, 0.6)'}`,
      text: isDark ? '#F87171' : '#DC2626',
      shadow: isDark ? '0 0 16px rgba(239, 68, 68, 0.3)' : '0 0 12px rgba(220, 38, 38, 0.15)',
    };
    if (isAdding) return {
      bg: 'rgba(34, 197, 94, 0.18)',
      border: `2px solid ${isDark ? 'rgba(34, 197, 94, 0.7)' : 'rgba(22, 163, 74, 0.6)'}`,
      text: isDark ? '#4ADE80' : '#16A34A',
      shadow: isDark ? '0 0 16px rgba(34, 197, 94, 0.3)' : '0 0 12px rgba(22, 163, 74, 0.15)',
    };
    if (isInWindow) return {
      bg: isDark ? 'rgba(59, 130, 246, 0.12)' : 'rgba(37, 99, 235, 0.06)',
      border: `2px solid ${isDark ? 'rgba(59, 130, 246, 0.7)' : 'rgba(37, 99, 235, 0.6)'}`,
      text: isDark ? '#93C5FD' : '#2563EB',
      shadow: isDark ? '0 0 16px rgba(59, 130, 246, 0.25)' : '0 0 12px rgba(37, 99, 235, 0.15)',
    };
    return {
      bg: isDark ? '#1E293B' : '#F8FAFC',
      border: `2px solid ${isDark ? '#334155' : '#E2E8F0'}`,
      text: 'text.secondary',
      shadow: 'none',
    };
  };

  const style = getStyle();

  return (
    <Box
      component={motion.div}
      layout
      key={`block-${index}`}
      initial={isAdding ? { x: 50, opacity: 0, scale: 0.8 } : {}}
      animate={
        isRemoving
          ? { y: -40, opacity: 0, scale: 0.8 }
          : { x: 0, y: 0, opacity: 1, scale: isInWindow ? 1.05 : 1 }
      }
      exit={{ y: -40, opacity: 0, scale: 0.8 }}
      transition={{
        duration: 0.5,
        ease: 'easeOut',
        layout: { duration: 0.4 },
      }}
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Index label */}
      <Typography
        variant="caption"
        sx={{
          mb: 0.5,
          fontWeight: 600,
          color: 'text.secondary',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '0.7rem',
        }}
      >
        [{index}]
      </Typography>

      {/* Value block */}
      <Box
        component={motion.div}
        animate={{
          background: style.bg,
          boxShadow: style.shadow,
        }}
        transition={{ duration: 0.35 }}
        sx={{
          width: 56,
          height: 56,
          borderRadius: 3.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: '1.25rem',
          position: 'relative',
          background: style.bg,
          border: style.border,
          color: style.text,
          boxShadow: style.shadow,
          fontFamily: '"JetBrains Mono", monospace',
        }}
      >
        {value}
        {/* Glow pulse for active window */}
        {isInWindow && !isRemoving && !isAdding && (
          <Box
            component={motion.div}
            animate={{ opacity: [0, 0.15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            sx={{
              position: 'absolute',
              inset: 0,
              borderRadius: 3.5,
              background: isDark ? 'rgba(59, 130, 246, 0.5)' : 'rgba(37, 99, 235, 0.4)',
            }}
          />
        )}
      </Box>

      {/* Remove indicator */}
      {isRemoving && (
        <Typography
          component={motion.span}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: -8 }}
          variant="caption"
          sx={{
            fontWeight: 700,
            position: 'absolute',
            top: -24,
            color: isDark ? '#F87171' : '#DC2626',
            fontSize: '0.65rem',
          }}
        >
          &uarr; OUT
        </Typography>
      )}

      {/* Add indicator */}
      {isAdding && (
        <Typography
          component={motion.span}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          variant="caption"
          sx={{
            fontWeight: 700,
            position: 'absolute',
            bottom: -24,
            color: isDark ? '#4ADE80' : '#16A34A',
            fontSize: '0.65rem',
          }}
        >
          IN &uarr;
        </Typography>
      )}
    </Box>
  );
};

interface WindowHighlightProps {
  start: number;
  end: number;
  arrLen: number;
  blockWidth: number;
  blockGap: number;
}

const WindowHighlight: React.FC<WindowHighlightProps> = ({ start, end, arrLen: _, blockWidth, blockGap }) => {
  const { isDark } = useAppTheme();
  if (end < 0 || start > end) return null;
  const left = start * (blockWidth + blockGap);
  const width = (end - start + 1) * (blockWidth + blockGap) - blockGap;

  return (
    <Box
      component={motion.div}
      layout
      animate={{ left, width }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      sx={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        borderRadius: 4,
        pointerEvents: 'none',
        background: isDark ? 'rgba(59, 130, 246, 0.04)' : 'rgba(37, 99, 235, 0.03)',
        border: `2px solid ${isDark ? 'rgba(59, 130, 246, 0.35)' : 'rgba(37, 99, 235, 0.3)'}`,
        boxShadow: isDark
          ? '0 0 24px rgba(59, 130, 246, 0.15)'
          : '0 0 16px rgba(37, 99, 235, 0.08)',
      }}
    />
  );
};

interface SlidingWindowArrayProps {
  arr: number[];
  step: SlidingWindowStep | null;
}

const SlidingWindowArray: React.FC<SlidingWindowArrayProps> = ({ arr, step }) => {
  const BLOCK_WIDTH = 56;  // matches width: 56px
  const BLOCK_GAP = 12;
  const { isDark } = useAppTheme();

  const getBlockState = (index: number) => {
    if (!step) return { isInWindow: false, isRemoving: false, isAdding: false };
    const isInWindow = step.operation !== 'init' && index >= step.windowStart && index <= step.windowEnd;
    const isRemoving = step.operation === 'remove' && index === step.removingIndex;
    const isAdding = step.operation === 'add' && index === step.addingIndex;
    return { isInWindow: isInWindow && !isRemoving && !isAdding, isRemoving, isAdding };
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      {/* Window label */}
      {step && step.windowEnd >= 0 && step.operation !== 'init' && (
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}
        >
          <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
            Active Window: [{step.windowStart}..{step.windowEnd}]
          </Typography>
          <Chip
            label={`size ${step.windowEnd - step.windowStart + 1}`}
            size="small"
            sx={{
              height: 18,
              fontSize: '0.65rem',
              fontWeight: 700,
              background: isDark ? 'rgba(59, 130, 246, 0.15)' : 'rgba(37, 99, 235, 0.06)',
              color: isDark ? '#60A5FA' : '#2563EB',
            }}
          />
        </Box>
      )}

      {/* Array container */}
      <Box sx={{ position: 'relative', pt: 4, pb: 3 }}>
        {/* Window highlight */}
        {step && (
          <WindowHighlight
            start={step.windowStart}
            end={step.windowEnd}
            arrLen={arr.length}
            blockWidth={BLOCK_WIDTH}
            blockGap={BLOCK_GAP}
          />
        )}

        {/* Array blocks */}
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'flex-end',
            gap: `${BLOCK_GAP}px`,
          }}
        >
          {arr.map((val, i) => {
            const { isInWindow, isRemoving, isAdding } = getBlockState(i);
            return (
              <ArrayBlock
                key={i}
                value={val}
                index={i}
                step={step}
                isInWindow={isInWindow}
                isRemoving={isRemoving}
                isAdding={isAdding}
              />
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default SlidingWindowArray;
