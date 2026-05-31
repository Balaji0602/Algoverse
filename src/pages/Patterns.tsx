import React, { useState } from 'react';
import { Box, Typography, Card, Grid, Chip, LinearProgress, InputBase } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { patterns } from '../data/patterns';
import { useAppStore } from '../store/appStore';
import { useAppTheme } from '../theme';
import type { Difficulty } from '../types';

const Patterns: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | Difficulty>('All');
  const { setCurrentPage, userProgress } = useAppStore();
  const { isDark } = useAppTheme();

  const filtered = patterns.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === 'All' || p.difficulty === filter;
    return matchSearch && matchFilter;
  });

  return (
    <Box sx={{ maxWidth: 1440, mx: 'auto', p: 3, py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontFamily: 'var(--font-heading)',
            color: 'text.primary',
          }}
        >
          Pattern Library
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Master {patterns.length} algorithmic patterns through interactive visualizations
        </Typography>
      </Box>

      {/* Filters */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 2,
          mb: 4,
          p: 2,
          borderRadius: '16px',
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        {/* Search Field */}
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            flex: '1 1 auto',
            minWidth: 240,
          }}
        >
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              pointerEvents: 'none',
              color: 'var(--text-disabled)',
            }}
          />
          <InputBase
            placeholder="Search patterns or tags..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            sx={{
              width: '100%',
              pl: 5,
              pr: 2,
              py: 0.5,
              fontSize: '0.875rem',
              borderRadius: '12px',
              backgroundColor: isDark ? 'background.default' : 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              color: 'text.primary',
              height: 38,
            }}
          />
        </Box>

        {/* Filter Badges */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.disabled' }}>
            <Filter size={14} />
          </Box>
          {(['All', 'Easy', 'Medium', 'Hard'] as const).map(d => {
            const isSelected = filter === d;
            return (
              <Chip
                key={d}
                label={d}
                onClick={() => setFilter(d)}
                color={
                  isSelected
                    ? d === 'Easy'
                      ? 'success'
                      : d === 'Medium'
                      ? 'warning'
                      : d === 'Hard'
                      ? 'error'
                      : 'primary'
                    : 'default'
                }
                variant={isSelected ? 'filled' : 'outlined'}
                sx={{
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  height: 32,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  borderColor: isSelected ? 'transparent' : 'divider',
                  bgcolor: isSelected ? undefined : 'background.default',
                  '&:hover': {
                    bgcolor: isSelected ? undefined : 'rgba(148, 163, 184, 0.12)',
                  },
                }}
              />
            );
          })}
        </Box>

        <Typography variant="body2" sx={{ color: 'text.disabled', ml: 'auto' }}>
          {filtered.length} patterns
        </Typography>
      </Box>

      {/* Pattern Grid */}
      <Grid container spacing={2}>
        <AnimatePresence>
          {filtered.map((pattern, i) => {
            const progress = userProgress[pattern.id];
            const solvedCount = progress?.solvedProblems.length || 0;
            const progressPct = (solvedCount / pattern.problemCount) * 100;

            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={pattern.id}>
                <Card
                  component={motion.button}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.02 }}
                  onClick={() => setCurrentPage(`pattern-${pattern.id}`)}
                  whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(0,0,0,0.3)', borderColor: 'primary.main' }}
                  whileTap={{ scale: 0.97 }}
                  sx={{
                    position: 'relative',
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    p: 3,
                    gap: 2,
                    height: '100%',
                    cursor: 'pointer',
                    width: '100%',
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  {/* Header */}
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', width: '100%' }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        flexShrink: 0,
                        background: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      {pattern.icon}
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
                      <Chip
                        label={pattern.difficulty}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.625rem',
                          fontWeight: 700,
                          backgroundColor:
                            pattern.difficulty === 'Easy'
                              ? 'rgba(34,197,94,0.1)'
                              : pattern.difficulty === 'Medium'
                              ? 'rgba(245,158,11,0.1)'
                              : 'rgba(239,68,68,0.1)',
                          color:
                            pattern.difficulty === 'Easy'
                              ? 'success.main'
                              : pattern.difficulty === 'Medium'
                              ? 'warning.main'
                              : 'error.main',
                          '& .MuiChip-label': { px: 1 },
                        }}
                      />
                      {pattern.hasVisualizer && (
                        <Chip
                          label="✨ Animated"
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: '0.625rem',
                            fontWeight: 700,
                            backgroundColor: 'rgba(59,130,246,0.1)',
                            color: 'primary.main',
                            '& .MuiChip-label': { px: 1 },
                          }}
                        />
                      )}
                    </Box>
                  </Box>

                  {/* Name & Description */}
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography
                      variant="body1"
                      sx={{
                        fontWeight: 700,
                        mb: 0.75,
                        fontFamily: 'var(--font-heading)',
                        color: 'text.primary',
                      }}
                    >
                      {pattern.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem', lineHeight: 1.5 }}>
                      {pattern.description.length > 90
                        ? pattern.description.slice(0, 90) + '...'
                        : pattern.description}
                    </Typography>
                  </Box>

                  {/* Complexity & Tags */}
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', my: 0.5 }}>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, fontFamily: 'var(--font-code)' }}>
                        {pattern.timeComplexity}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.disabled', ml: 0.5 }}>Time</Typography>
                    </Box>
                    <Box sx={{ width: '1px', height: 12, bgcolor: 'divider' }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: 'secondary.main', fontWeight: 700, fontFamily: 'var(--font-code)' }}>
                        {pattern.spaceComplexity}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.disabled', ml: 0.5 }}>Space</Typography>
                    </Box>
                  </Box>

                  {/* Tags */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {pattern.tags.slice(0, 3).map(tag => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.625rem',
                          bgcolor: 'background.default',
                          color: 'text.secondary',
                          border: '1px solid',
                          borderColor: 'divider',
                          '& .MuiChip-label': { px: 1 },
                        }}
                      />
                    ))}
                  </Box>

                  {/* Progress */}
                  <Box sx={{ width: '100%', mt: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: 'text.disabled' }}>Progress</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        {solvedCount}/{pattern.problemCount}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={progressPct}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: 'background.default',
                        '& .MuiLinearProgress-bar': {
                          background:
                            progressPct === 100
                              ? 'linear-gradient(90deg, #22C55E, #16A34A)'
                              : 'linear-gradient(90deg, #3B82F6, #8B5CF6)',
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Box>
                </Card>
              </Grid>
            );
          })}
        </AnimatePresence>
      </Grid>

      {filtered.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography variant="h3" sx={{ mb: 1.5 }}>🔍</Typography>
          <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
            No patterns found
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Try a different search term or filter
          </Typography>
        </Box>
      )}
    </Box>
  );
};
export default Patterns;
