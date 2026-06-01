import React, { useState } from 'react';
import { Box, Typography, Button, Tabs, Tab, Grid, Card, Divider, Chip, Paper } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { getPatternById } from '../data/patterns';
import { getProblemsByPattern } from '../data/problems';
import UniversalVisualizer from '../components/visualizers/UniversalVisualizer';
import StepNarrator from '../components/visualizers/StepNarrator';
import { useAnimationStore } from '../store/animationStore';
import { useAppTheme } from '../theme';
import { ArrowLeft, Clock, Database, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';

type TabType = 'overview' | 'visualizer' | 'problems' | 'tips';

interface PatternDetailProps {
  patternId: string;
}

const PatternDetail: React.FC<PatternDetailProps> = ({ patternId }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const { setCurrentPage, userProgress } = useAppStore();
  const { steps } = useAnimationStore();
  const { isDark } = useAppTheme();
  const pattern = getPatternById(patternId);
  const problems = getProblemsByPattern(patternId);

  if (!pattern) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h3" sx={{ mb: 1.5 }}>😕</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>Pattern not found</Typography>
        </Box>
      </Box>
    );
  }

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📖' },
    { id: 'visualizer', label: 'Visualizer', icon: '🎬' },
    { id: 'problems', label: `Problems (${problems.length})`, icon: '💻' },
    { id: 'tips', label: 'Interview Tips', icon: '💡' },
  ];

  const solvedProblems = userProgress[patternId]?.solvedProblems || [];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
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
          onClick={() => setCurrentPage('patterns')}
          component={motion.button}
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.95 }}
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
          Back
        </Button>

        <Divider orientation="vertical" flexItem sx={{ height: 24, alignSelf: 'center' }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h4" sx={{ fontSize: '1.75rem' }}>{pattern.icon}</Typography>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              {pattern.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.25, flexWrap: 'wrap' }}>
              <Chip
                label={pattern.difficulty}
                size="small"
                sx={{
                  height: 18,
                  fontSize: '0.625rem',
                  fontWeight: 700,
                  backgroundColor:
                    pattern.difficulty === 'Easy'
                      ? 'rgba(34,197,94,0.12)'
                      : pattern.difficulty === 'Medium'
                      ? 'rgba(245,158,11,0.12)'
                      : 'rgba(239,68,68,0.12)',
                  color:
                    pattern.difficulty === 'Easy'
                      ? 'success.main'
                      : pattern.difficulty === 'Medium'
                      ? 'warning.main'
                      : 'error.main',
                  '& .MuiChip-label': { px: 1 },
                }}
              />
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                {problems.length} problems
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                ·
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                {solvedProblems.length}/{problems.length} solved
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Complexity badges */}
        <Box sx={{ ml: 'auto', display: 'flex', gap: 1.5 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 1.5,
              py: 0.75,
              borderRadius: '12px',
              backgroundColor: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid rgba(59, 130, 246, 0.15)',
            }}
          >
            <Clock size={13} style={{ color: '#3B82F6' }} />
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', fontFamily: 'var(--font-code)' }}>
              {pattern.timeComplexity}
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 1.5,
              py: 0.75,
              borderRadius: '12px',
              backgroundColor: 'rgba(139, 92, 246, 0.08)',
              border: '1px solid rgba(139, 92, 246, 0.15)',
            }}
          >
            <Database size={13} style={{ color: '#8B5CF6' }} />
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'secondary.main', fontFamily: 'var(--font-code)' }}>
              {pattern.spaceComplexity}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', px: 2 }}>
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 600,
              minWidth: 100,
              fontSize: '0.875rem',
              py: 1.5,
            },
          }}
        >
          {tabs.map(tab => (
            <Tab
              key={tab.id}
              value={tab.id}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </Box>
              }
            />
          ))}
        </Tabs>
      </Box>

      {/* Tab Content */}
      <Box sx={{ flex: 1, overflowY: 'auto' }}>
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <Box
              component={motion.div}
              key="overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              sx={{ p: 3, maxWidth: 880 }}
            >
              <Card sx={{ p: 3, mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5, fontFamily: 'var(--font-heading)' }}>
                  What is {pattern.name}?
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 3, whiteSpace: 'pre-line' }}>
                  {pattern.longDescription}
                </Typography>
                <Grid container spacing={1.5}>
                  {pattern.useCases.map((uc, i) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={i}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, color: 'text.secondary' }}>
                        <CheckCircle2 size={14} style={{ color: '#22C55E', marginTop: 3, flexShrink: 0 }} />
                        <Typography variant="body2" sx={{ fontSize: '0.8125rem' }}>
                          {uc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Card>

              {/* Complexity Table */}
              <Card sx={{ overflow: 'hidden', mb: 3 }}>
                <Box sx={{ px: 2.5, py: 1.5, bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>Complexity Analysis</Typography>
                </Box>
                <Grid container sx={{ bgcolor: 'background.paper' }}>
                  {[
                    { label: 'Time Complexity', value: pattern.timeComplexity, color: 'primary.main', icon: '⏱️' },
                    { label: 'Space Complexity', value: pattern.spaceComplexity, color: 'secondary.main', icon: '💾' },
                  ].map((c, idx) => (
                    <Grid
                      size={{ xs: 6 }}
                      key={c.label}
                      sx={{
                        p: 3,
                        textAlign: 'center',
                        borderRight: idx === 0 ? '1px solid' : 'none',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography variant="h4" sx={{ mb: 1 }}>{c.icon}</Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5, fontFamily: 'var(--font-code)', color: c.color }}>
                        {c.value}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.disabled' }}>{c.label}</Typography>
                    </Grid>
                  ))}
                </Grid>
              </Card>

              {/* Tags */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {pattern.tags.map(tag => (
                  <Chip
                    key={tag}
                    label={tag}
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

          {activeTab === 'visualizer' && (
            <Box
              component={motion.div}
              key="visualizer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              sx={{ p: 3 }}
            >
              {pattern.hasVisualizer ? (
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, xl: 9 }}>
                    <UniversalVisualizer patternId={patternId} />
                  </Grid>
                  <Grid size={{ xs: 12, xl: 3 }}>
                    <StepNarrator steps={steps} />
                  </Grid>
                </Grid>
              ) : (
                <Paper
                  variant="outlined"
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    py: 8,
                    px: 3,
                    borderStyle: 'dashed',
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="h3" sx={{ mb: 2 }}>🚧</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'var(--font-heading)' }}>
                    Visualizer Coming Soon
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 440 }}>
                    We're building an interactive visualizer for {pattern.name}. Check out the Sliding Window visualizer in the meantime!
                  </Typography>
                </Paper>
              )}
            </Box>
          )}

          {activeTab === 'problems' && (
            <Box
              component={motion.div}
              key="problems"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              sx={{ p: 3, maxWidth: 880 }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {problems.map((problem, i) => {
                  const isSolved = solvedProblems.includes(problem.id);
                  return (
                    <Card
                      component={motion.div}
                      key={problem.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      sx={{
                        p: 2.5,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2.5,
                        borderColor: isSolved ? 'success.main' : 'divider',
                        borderWidth: isSolved ? 1 : 1,
                        bgcolor: 'background.paper',
                      }}
                    >
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.875rem',
                          fontWeight: 'bold',
                          flexShrink: 0,
                          backgroundColor: isSolved ? 'rgba(34,197,94,0.15)' : 'background.default',
                          border: '1px solid',
                          borderColor: isSolved ? 'success.main' : 'divider',
                          color: isSolved ? 'success.main' : 'text.disabled',
                        }}
                      >
                        {isSolved ? '✓' : i + 1}
                      </Box>

                      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5, flexWrap: 'wrap' }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                            {problem.title}
                          </Typography>
                          <Chip
                            label={problem.difficulty}
                            size="small"
                            sx={{
                              height: 18,
                              fontSize: '0.625rem',
                              fontWeight: 700,
                              backgroundColor:
                                problem.difficulty === 'Easy'
                                  ? 'rgba(34,197,94,0.1)'
                                  : problem.difficulty === 'Medium'
                                  ? 'rgba(245,158,11,0.1)'
                                  : 'rgba(239,68,68,0.1)',
                              color:
                                problem.difficulty === 'Easy'
                                  ? 'success.main'
                                  : problem.difficulty === 'Medium'
                                  ? 'warning.main'
                                  : 'error.main',
                              '& .MuiChip-label': { px: 1 },
                            }}
                          />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Typography variant="caption" sx={{ color: 'text.disabled', fontFamily: 'var(--font-code)' }}>
                            {problem.timeComplexity}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.disabled' }}>·</Typography>
                          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                            {problem.companies.slice(0, 3).map(c => (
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
                        </Box>
                      </Box>

                      <Button
                        variant="contained"
                        onClick={() => setCurrentPage(`problem-${problem.id}`)}
                        component={motion.button}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        sx={{
                          bgcolor: 'rgba(59,130,246,0.12)',
                          color: 'primary.light',
                          border: '1px solid',
                          borderColor: 'primary.light',
                          borderRadius: '12px',
                          fontWeight: 600,
                          fontSize: '0.8125rem',
                          flexShrink: 0,
                          px: 2.5,
                          '&:hover': {
                            bgcolor: 'rgba(59,130,246,0.2)',
                          },
                        }}
                      >
                        Solve →
                      </Button>
                    </Card>
                  );
                })}
              </Box>
            </Box>
          )}

          {activeTab === 'tips' && (
            <Box
              component={motion.div}
              key="tips"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              sx={{ p: 3, maxWidth: 880 }}
            >
              <Grid container spacing={3}>
                {/* Common Mistakes */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <Card
                    sx={{
                      p: 3,
                      height: '100%',
                      background: 'rgba(239,68,68,0.06)',
                      border: '1px solid rgba(239,68,68,0.2)',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                      <AlertTriangle size={18} style={{ color: '#EF4444' }} />
                      <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'error.main' }}>
                        Common Mistakes
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {pattern.commonMistakes.map((m, i) => (
                        <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, color: 'text.secondary' }}>
                          <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 'bold', lineHeight: 1 }}>✗</Typography>
                          <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>{m}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </Card>
                </Grid>

                {/* Interview Tips */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <Card
                    sx={{
                      p: 3,
                      height: '100%',
                      background: 'rgba(34,197,94,0.06)',
                      border: '1px solid rgba(34,197,94,0.2)',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                      <Lightbulb size={18} style={{ color: '#22C55E' }} />
                      <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'success.main' }}>
                        Interview Tips
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {pattern.interviewTips.map((tip, i) => (
                        <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, color: 'text.secondary' }}>
                          <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 'bold', lineHeight: 1 }}>✓</Typography>
                          <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>{tip}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}
        </AnimatePresence>
      </Box>
    </Box>
  );
};
export default PatternDetail;
