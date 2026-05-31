import React, { useState } from 'react';
import { Box, Typography, Button, Grid, Card, Divider, Chip, Paper, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import { ArrowLeft, Bookmark, BookmarkCheck, Copy, Check, Clock, Database } from 'lucide-react';
import { getProblemById } from '../data/problems';
import { useAppStore } from '../store/appStore';
import { useAppTheme } from '../theme';
import type { Language } from '../types';

const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'java', label: 'Java' },
  { id: 'cpp', label: 'C++' },
];

interface ProblemDetailProps {
  problemId: string;
}

const ProblemDetail: React.FC<ProblemDetailProps> = ({ problemId }) => {
  const [language, setLanguage] = useState<Language>('python');
  const [copied, setCopied] = useState(false);
  const { setCurrentPage, bookmarks, toggleBookmark, markProblemSolved, userProgress } = useAppStore();
  const { isDark } = useAppTheme();
  const problem = getProblemById(problemId);

  if (!problem) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifycontent: 'center', height: '100%' }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h3" sx={{ mb: 1.5 }}>😕</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>Problem not found</Typography>
        </Box>
      </Box>
    );
  }

  const isBookmarked = bookmarks.includes(problem.id);
  const isSolved = userProgress[problem.patternId]?.solvedProblems.includes(problem.id);

  const handleCopy = () => {
    navigator.clipboard.writeText(problem.solutions[language]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMarkSolved = () => {
    markProblemSolved(problem.patternId, problem.id);
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box
        sx={{
          px: 3,
          py: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap',
          backgroundColor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Button
          onClick={() => setCurrentPage(`pattern-${problem.patternId}`)}
          component={motion.button}
          whileHover={{ x: -3 }}
          startIcon={<ArrowLeft size={16} />}
          sx={{
            color: 'text.secondary',
            textTransform: 'none',
            fontSize: '0.875rem',
            fontWeight: 500,
            p: 0.5,
            minWidth: 'auto',
            '&:hover': { background: 'none', color: 'text.primary' },
          }}
        >
          Back to Pattern
        </Button>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton
            onClick={() => toggleBookmark(problem.id)}
            component={motion.button}
            whileTap={{ scale: 0.9 }}
            sx={{
              width: 38,
              height: 38,
              borderRadius: '12px',
              backgroundColor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              color: isBookmarked ? 'primary.main' : 'text.disabled',
              '&:hover': {
                backgroundColor: 'rgba(148, 163, 184, 0.1)',
              },
            }}
          >
            {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          </IconButton>

          {!isSolved && (
            <Button
              variant="contained"
              onClick={handleMarkSolved}
              component={motion.button}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              sx={{
                bgcolor: 'rgba(34, 197, 94, 0.15)',
                borderColor: 'rgba(34, 197, 94, 0.3)',
                color: 'success.main',
                fontWeight: 600,
                borderRadius: '12px',
                px: 2.5,
                height: 38,
                boxShadow: 'none',
                '&:hover': {
                  bgcolor: 'rgba(34, 197, 94, 0.25)',
                  boxShadow: 'none',
                },
              }}
            >
              ✓ Mark Solved
            </Button>
          )}

          {isSolved && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                height: 38,
                borderRadius: '12px',
                backgroundColor: 'rgba(34, 197, 94, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.25)',
              }}
            >
              <Check size={14} style={{ color: '#22C55E' }} />
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.main' }}>
                Solved!
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
        <Grid container sx={{ height: '100%' }}>
          {/* Left Panel: Problem details */}
          <Grid
            size={{ xs: 12, xl: 6 }}
            sx={{
              p: 3,
              overflowY: 'auto',
              borderRight: { xl: '1px solid' },
              borderColor: 'divider',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                {problem.title}
              </Typography>
              <Chip
                label={problem.difficulty}
                size="small"
                sx={{
                  height: 20,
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
            </Box>

            {/* Complexity badges */}
            <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 1.5,
                  py: 0.75,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(59, 130, 246, 0.08)',
                  border: '1px solid rgba(59, 130, 246, 0.15)',
                }}
              >
                <Clock size={12} style={{ color: '#3B82F6' }} />
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', fontFamily: 'var(--font-code)' }}>
                  {problem.timeComplexity}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 1.5,
                  py: 0.75,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(139, 92, 246, 0.08)',
                  border: '1px solid rgba(139, 92, 246, 0.15)',
                }}
              >
                <Database size={12} style={{ color: '#8B5CF6' }} />
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'secondary.main', fontFamily: 'var(--font-code)' }}>
                  {problem.spaceComplexity}
                </Typography>
              </Box>
            </Box>

            {/* Description */}
            <Card sx={{ p: 2.5, mb: 3, bgcolor: 'background.paper' }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                {problem.description}
              </Typography>
            </Card>

            {/* Examples */}
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5, fontFamily: 'var(--font-heading)' }}>
              Examples
            </Typography>
            {problem.examples.map((ex, i) => (
              <Card key={i} sx={{ p: 2.5, mb: 2, bgcolor: 'background.paper' }}>
                <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, mb: 1.5, display: 'block' }}>
                  Example {i + 1}
                </Typography>
                <Box sx={{ fontFamily: 'var(--font-code)', fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                  <Box>
                    <Box component="span" sx={{ color: 'text.disabled' }}>Input: </Box>
                    <Box component="span" sx={{ color: 'primary.light', fontWeight: 600 }}>{ex.input}</Box>
                  </Box>
                  <Box>
                    <Box component="span" sx={{ color: 'text.disabled' }}>Output: </Box>
                    <Box component="span" sx={{ color: 'success.main', fontWeight: 600 }}>{ex.output}</Box>
                  </Box>
                  {ex.explanation && (
                    <Typography variant="caption" sx={{ color: 'text.disabled', fontStyle: 'italic', mt: 0.5 }}>
                      Explanation: {ex.explanation}
                    </Typography>
                  )}
                </Box>
              </Card>
            ))}

            {/* Constraints */}
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mt: 3, mb: 1.5, fontFamily: 'var(--font-heading)' }}>
              Constraints
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
              {problem.constraints.map((c, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', fontFamily: 'var(--font-code)', fontSize: '0.8125rem' }}>
                  <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 'bold' }}>•</Typography>
                  {c}
                </Box>
              ))}
            </Box>

            {/* Hints */}
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5, fontFamily: 'var(--font-heading)' }}>
              Hints
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {problem.hints.map((h, i) => (
                <Box
                  component="details"
                  key={i}
                  sx={{
                    borderRadius: '12px',
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    overflow: 'hidden',
                    '& summary': {
                      px: 2,
                      py: 1.5,
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: 'text.secondary',
                      userSelect: 'none',
                      outline: 'none',
                    },
                    '&[open] summary': {
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                    },
                  }}
                >
                  <Typography component="summary" variant="body2">
                    💡 Hint {i + 1}
                  </Typography>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: isDark ? 'rgba(245,158,11,0.06)' : 'rgba(245,158,11,0.03)',
                      borderLeft: '3px solid',
                      borderLeftColor: 'warning.main',
                      color: 'text.secondary',
                      fontSize: '0.8125rem',
                    }}
                  >
                    {h}
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Asked Companies */}
            {problem.companies.length > 0 && (
              <Box sx={{ mt: 4 }}>
                <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 1.5, display: 'block' }}>
                  Asked at
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {problem.companies.map(c => (
                    <Chip
                      key={c}
                      label={c}
                      size="small"
                      sx={{
                        bgcolor: 'background.paper',
                        border: '1px solid',
                        borderColor: 'divider',
                        color: 'text.secondary',
                        fontWeight: 500,
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Grid>

          {/* Right Panel: Solution Code */}
          <Grid size={{ xs: 12, xl: 6 }} sx={{ p: 3, overflowY: 'auto' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                Solution
              </Typography>
              <Button
                size="small"
                onClick={handleCopy}
                component={motion.button}
                whileTap={{ scale: 0.95 }}
                startIcon={copied ? <Check size={13} /> : <Copy size={13} />}
                sx={{
                  bgcolor: copied ? 'rgba(34,197,94,0.12)' : 'background.paper',
                  border: '1px solid',
                  borderColor: copied ? 'success.main' : 'divider',
                  color: copied ? 'success.main' : 'text.secondary',
                  borderRadius: '8px',
                  px: 2,
                  py: 0.5,
                  fontSize: '0.8125rem',
                  textTransform: 'none',
                  '&:hover': {
                    bgcolor: copied ? 'rgba(34,197,94,0.18)' : 'rgba(148, 163, 184, 0.1)',
                  },
                }}
              >
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </Box>

            {/* Language Selection */}
            <Box sx={{ display: 'flex', gap: 1, mb: 2.5, flexWrap: 'wrap' }}>
              {LANGUAGES.map(lang => {
                const isSelected = language === lang.id;
                return (
                  <Chip
                    key={lang.id}
                    label={lang.label}
                    onClick={() => setLanguage(lang.id)}
                    sx={{
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      height: 32,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      bgcolor: isSelected ? 'rgba(59, 130, 246, 0.15)' : 'background.paper',
                      border: '1px solid',
                      borderColor: isSelected ? 'primary.main' : 'divider',
                      color: isSelected ? 'primary.light' : 'text.disabled',
                      fontFamily: 'var(--font-code)',
                      '&:hover': {
                        bgcolor: isSelected ? 'rgba(59, 130, 246, 0.2)' : 'rgba(148, 163, 184, 0.1)',
                      },
                    }}
                  />
                );
              })}
            </Box>

            {/* Code Visualizer Wrapper */}
            <Paper
              sx={{
                p: 2.5,
                bgcolor: '#0D1117',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '16px',
                overflow: 'hidden',
                mb: 3,
              }}
            >
              <Box
                component="pre"
                sx={{
                  margin: 0,
                  fontSize: '0.8125rem',
                  overflowX: 'auto',
                  fontFamily: 'var(--font-code)',
                  color: '#9CA3AF',
                  lineHeight: 1.8,
                }}
              >
                {problem.solutions[language]}
              </Box>
            </Paper>

            {/* Complexity Analysis Cards */}
            <Card sx={{ p: 2.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 2 }}>Complexity Analysis</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Time Complexity</Typography>
                  <Chip
                    label={problem.timeComplexity}
                    size="small"
                    sx={{
                      height: 24,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      bgcolor: 'rgba(59, 130, 246, 0.1)',
                      color: 'primary.main',
                      fontFamily: 'var(--font-code)',
                      borderRadius: '6px',
                    }}
                  />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Space Complexity</Typography>
                  <Chip
                    label={problem.spaceComplexity}
                    size="small"
                    sx={{
                      height: 24,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      bgcolor: 'rgba(139, 92, 246, 0.1)',
                      color: 'secondary.main',
                      fontFamily: 'var(--font-code)',
                      borderRadius: '6px',
                    }}
                  />
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default ProblemDetail;
