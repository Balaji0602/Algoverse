import React, { useState } from 'react';
import { Box, Typography, Card, Chip, InputBase, Select, MenuItem, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Bookmark } from 'lucide-react';
import { problems } from '../data/problems';
import { patterns } from '../data/patterns';
import { useAppStore } from '../store/appStore';
import { useAppTheme } from '../theme';
import type { Difficulty } from '../types';

const Problems: React.FC = () => {
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<'All' | Difficulty>('All');
  const [patternFilter, setPatternFilter] = useState('all');
  const { setCurrentPage, bookmarks, toggleBookmark, userProgress } = useAppStore();
  const { isDark } = useAppTheme();

  const filtered = problems.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchDiff = diffFilter === 'All' || p.difficulty === diffFilter;
    const matchPattern = patternFilter === 'all' || p.patternId === patternFilter;
    return matchSearch && matchDiff && matchPattern;
  });

  return (
    <Box sx={{ maxWidth: 1440, mx: 'auto', p: 3, py: 4 }}>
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
          Problems
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          {problems.length} problems across {patterns.length} patterns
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
            placeholder="Search problems..."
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

        {/* Pattern Dropdown */}
        <Select
          value={patternFilter}
          onChange={e => setPatternFilter(e.target.value)}
          size="small"
          sx={{
            height: 38,
            borderRadius: '12px',
            minWidth: 180,
            bgcolor: isDark ? 'background.default' : 'background.paper',
            borderColor: 'divider',
            '& .MuiSelect-select': {
              fontSize: '0.875rem',
              fontWeight: 500,
            },
          }}
        >
          <MenuItem value="all">All Patterns</MenuItem>
          {patterns.map(p => (
            <MenuItem key={p.id} value={p.id}>
              {p.icon} {p.name}
            </MenuItem>
          ))}
        </Select>

        {/* Difficulty Chips */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
          {(['All', 'Easy', 'Medium', 'Hard'] as const).map(d => {
            const isSelected = diffFilter === d;
            return (
              <Chip
                key={d}
                label={d}
                onClick={() => setDiffFilter(d)}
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
      </Box>

      {/* Problem Table */}
      <TableContainer component={Card} sx={{ overflow: 'hidden' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'background.paper' }}>
            <TableRow>
              <TableCell sx={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', py: 1.5 }}>#</TableCell>
              <TableCell sx={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', py: 1.5 }}>Title</TableCell>
              <TableCell sx={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', py: 1.5 }}>Pattern</TableCell>
              <TableCell sx={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', py: 1.5 }}>Difficulty</TableCell>
              <TableCell sx={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', py: 1.5 }}>Companies</TableCell>
              <TableCell sx={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', py: 1.5 }}>Time Complexity</TableCell>
              <TableCell sx={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', py: 1.5, textAlign: 'right' }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <AnimatePresence>
              {filtered.map((problem, i) => {
                const isSolved = userProgress[problem.patternId]?.solvedProblems.includes(problem.id);
                const isBookmarked = bookmarks.includes(problem.id);
                const pattern = patterns.find(p => p.id === problem.patternId);

                return (
                  <TableRow
                    key={problem.id}
                    component={motion.tr}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.01 }}
                    onClick={() => setCurrentPage(`problem-${problem.id}`)}
                    sx={{
                      cursor: 'pointer',
                      bgcolor: isSolved
                        ? isDark
                          ? 'rgba(34, 197, 94, 0.03)'
                          : 'rgba(34, 197, 94, 0.01)'
                        : 'transparent',
                      '&:hover': {
                        bgcolor: isDark ? 'rgba(255, 255, 255, 0.03) !important' : 'rgba(0, 0, 0, 0.02) !important',
                      },
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    {/* Number */}
                    <TableCell sx={{ fontFamily: 'var(--font-code)', color: 'text.disabled', fontSize: '0.8125rem' }}>
                      {i + 1}
                    </TableCell>

                    {/* Title */}
                    <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>
                      {problem.title}
                    </TableCell>

                    {/* Pattern */}
                    <TableCell>
                      <Chip
                        label={`${pattern?.icon} ${pattern?.name}`}
                        size="small"
                        sx={{
                          height: 22,
                          fontSize: '0.6875rem',
                          bgcolor: 'background.default',
                          color: 'text.secondary',
                          border: '1px solid',
                          borderColor: 'divider',
                        }}
                      />
                    </TableCell>

                    {/* Difficulty */}
                    <TableCell>
                      <Chip
                        label={problem.difficulty}
                        size="small"
                        sx={{
                          height: 22,
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          backgroundColor:
                            problem.difficulty === 'Easy'
                              ? 'rgba(34,197,94,0.12)'
                              : problem.difficulty === 'Medium'
                              ? 'rgba(245,158,11,0.12)'
                              : 'rgba(239,68,68,0.12)',
                          color:
                            problem.difficulty === 'Easy'
                              ? 'success.main'
                              : problem.difficulty === 'Medium'
                              ? 'warning.main'
                              : 'error.main',
                        }}
                      />
                    </TableCell>

                    {/* Companies */}
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        {problem.companies.slice(0, 2).map(c => (
                          <Chip
                            key={c}
                            label={c}
                            size="small"
                            sx={{
                              height: 18,
                              fontSize: '0.625rem',
                              bgcolor: 'background.default',
                              color: 'text.disabled',
                              '& .MuiChip-label': { px: 1 },
                            }}
                          />
                        ))}
                      </Box>
                    </TableCell>

                    {/* Time Complexity */}
                    <TableCell sx={{ fontFamily: 'var(--font-code)', fontWeight: 700, color: 'primary.main', fontSize: '0.8125rem' }}>
                      {problem.timeComplexity}
                    </TableCell>

                    {/* Status & Bookmark */}
                    <TableCell sx={{ textAlign: 'right', py: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1.5 }}>
                        {isSolved ? (
                          <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 'bold' }}>✓</Typography>
                        ) : (
                          <Typography variant="body2" sx={{ color: 'text.disabled' }}>○</Typography>
                        )}
                        <IconButton
                          size="small"
                          onClick={e => {
                            e.stopPropagation();
                            toggleBookmark(problem.id);
                          }}
                          sx={{ color: isBookmarked ? 'primary.main' : 'text.disabled' }}
                        >
                          <Bookmark
                            size={14}
                            fill={isBookmarked ? 'currentColor' : 'none'}
                          />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </AnimatePresence>
          </TableBody>
        </Table>
      </TableContainer>

      {filtered.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 10, color: 'text.disabled' }}>
          <Typography variant="h3" sx={{ mb: 1.5 }}>🔍</Typography>
          <Typography variant="body1">No problems match your search</Typography>
        </Box>
      )}
    </Box>
  );
};

export default Problems;
