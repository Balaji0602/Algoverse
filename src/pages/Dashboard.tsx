import React from 'react';
import { Box, Typography, Button, Card, CardContent, Grid, Chip, LinearProgress } from '@mui/material';
import { motion } from 'framer-motion';
import {
  TrendingUp, Code2, Flame, Star, ArrowRight,
  BookOpen, Clock
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useAppTheme } from '../theme';
import { patterns } from '../data/patterns';
import { problems } from '../data/problems';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Dashboard: React.FC = () => {
  const { totalSolved, streak, totalXP, setCurrentPage, userProgress } = useAppStore();
  const { isDark } = useAppTheme();
  const completedPatterns = Object.values(userProgress).filter(p => p.visitedPattern).length;

  const stats = [
    { label: 'Problems Solved', value: totalSolved, icon: <Code2 size={20} />, color: isDark ? '#3B82F6' : '#2563EB', bg: 'rgba(59,130,246,0.06)', border: 'rgba(59,130,246,0.15)' },
    { label: 'Patterns Learned', value: completedPatterns, icon: <BookOpen size={20} />, color: isDark ? '#8B5CF6' : '#7C3AED', bg: 'rgba(139,92,246,0.06)', border: 'rgba(139,92,246,0.15)' },
    { label: 'Day Streak', value: streak, icon: <Flame size={20} />, color: isDark ? '#FBBF24' : '#F59E0B', bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.15)' },
    { label: 'Total XP', value: totalXP.toLocaleString(), icon: <Star size={20} />, color: isDark ? '#22C55E' : '#16A34A', bg: 'rgba(34,197,94,0.06)', border: 'rgba(34,197,94,0.15)' },
  ];

  const recentPatterns = patterns.slice(0, 4);
  const popularProblems = problems.slice(0, 5);

  return (
    <Box sx={{ maxWidth: 1440, mx: 'auto', p: 3, py: 4 }}>
      <Box
        component={motion.div}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}
      >
        {/* Hero Banner */}
        <Card
          component={motion.div}
          variants={itemVariants}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            p: { xs: 2.5, md: 4 },
            background: isDark
              ? 'linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.15) 50%, rgba(6,182,212,0.1) 100%)'
              : 'linear-gradient(135deg, rgba(59,130,246,0.06) 0%, rgba(139,92,246,0.06) 50%, rgba(6,182,212,0.04) 100%)',
            borderColor: isDark ? 'rgba(59,130,246,0.25)' : 'rgba(59,130,246,0.15)',
          }}
        >
          {/* Background decoration */}
          <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            <Box
              sx={{
                position: 'absolute',
                top: -48,
                right: -48,
                width: 256,
                height: 256,
                borderRadius: '50%',
                opacity: 0.1,
                background: 'radial-gradient(circle, #3B82F6, transparent)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: -32,
                left: -32,
                width: 192,
                height: 192,
                borderRadius: '50%',
                opacity: 0.1,
                background: 'radial-gradient(circle, #8B5CF6, transparent)',
              }}
            />
          </Box>

          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <Typography variant="h5" component="span" sx={{ fontSize: '1.5rem' }}>👋</Typography>
              <Chip
                label="Welcome back!"
                size="small"
                color="primary"
                sx={{ fontWeight: 600, fontSize: '0.75rem', height: 22 }}
              />
            </Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 1,
                fontFamily: 'var(--font-heading)',
                color: 'text.primary',
                fontSize: { xs: '1.75rem', md: '2.25rem' },
              }}
            >
              Ready to master{' '}
              <Box component="span" sx={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                algorithms
              </Box>{' '}
              today?
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
              You're on a {streak}-day streak! Keep the momentum going.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                onClick={() => setCurrentPage('patterns')}
                component={motion.button}
                whileHover={{ scale: 1.03, boxShadow: '0 0 24px rgba(59,130,246,0.4)' }}
                whileTap={{ scale: 0.97 }}
                startIcon={<BookOpen size={16} />}
                sx={{
                  background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                  color: 'white',
                  borderRadius: '12px',
                  boxShadow: 'none',
                }}
              >
                Browse Patterns
              </Button>
              <Button
                variant="outlined"
                onClick={() => setCurrentPage('roadmap')}
                component={motion.button}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                startIcon={<TrendingUp size={16} />}
                sx={{
                  borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
                  color: 'text.primary',
                  borderRadius: '12px',
                  bgcolor: 'background.paper',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                  },
                }}
              >
                View Roadmap
              </Button>
            </Box>
          </Box>
        </Card>

        {/* Stats Grid */}
        <Grid container spacing={2} variants={itemVariants} component={motion.div}>
          {stats.map((stat) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.label}>
              <Card
                component={motion.div}
                whileHover={{ y: -3, boxShadow: `0 8px 24px ${stat.bg}` }}
                sx={{
                  bgcolor: stat.bg,
                  borderColor: stat.border,
                  textAlign: 'center',
                  p: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', mb: 1.5 }}>
                  <Box sx={{ color: stat.color, display: 'flex', alignItems: 'center' }}>
                    {stat.icon}
                  </Box>
                  <TrendingUp size={14} style={{ color: stat.color, opacity: 0.6 }} />
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700, color: stat.color, mb: 0.5, fontSize: '2rem', fontFamily: 'var(--font-heading)' }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  {stat.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Two Column Section */}
        <Grid container spacing={3} variants={itemVariants} component={motion.div}>
          {/* Featured Pattern — Sliding Window */}
          <Grid size={{ xs: 12, lg: 8 }}>
            <Card sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.5, display: 'block' }}>
                    ⭐ Featured Pattern
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                    Sliding Window
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontSize: '2.25rem' }}>🪟</Typography>
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, flexGrow: 1 }}>
                Master the art of processing subarrays efficiently. See the algorithm come to life with our interactive visualizer.
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body1" sx={{ fontWeight: 700, color: 'primary.main' }}>O(n)</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>Time</Typography>
                </Box>
                <Box sx={{ width: '1px', height: 24, bgcolor: 'divider' }} />
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body1" sx={{ fontWeight: 700, color: 'secondary.main' }}>O(1)</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>Space</Typography>
                </Box>
                <Box sx={{ width: '1px', height: 24, bgcolor: 'divider' }} />
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body1" sx={{ fontWeight: 700, color: 'success.main' }}>6</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>Problems</Typography>
                </Box>
              </Box>

              {/* Mini animation preview */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  p: 2,
                  mb: 3,
                  borderRadius: '12px',
                  backgroundColor: isDark ? 'rgba(59,130,246,0.06)' : 'rgba(59,130,246,0.03)',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(59,130,246,0.1)' : 'rgba(59,130,246,0.05)',
                  justifyContent: 'center',
                }}
              >
                {[2, 1, 5, 1, 3, 2].map((val, i) => (
                  <Box
                    component={motion.div}
                    key={i}
                    animate={{ scale: i >= 0 && i <= 2 ? [1, 1.1, 1] : 1 }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.875rem',
                      fontWeight: 'bold',
                      background: i >= 0 && i <= 2 ? 'rgba(59,130,246,0.25)' : 'background.default',
                      border: '1px solid',
                      borderColor: i >= 0 && i <= 2 ? 'primary.main' : 'divider',
                      color: i >= 0 && i <= 2 ? 'primary.light' : 'text.secondary',
                      fontFamily: 'var(--font-code)',
                    }}
                  >
                    {val}
                  </Box>
                ))}
              </Box>

              <Box>
                <Button
                  variant="contained"
                  onClick={() => setCurrentPage('pattern-sliding-window')}
                  component={motion.button}
                  whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(59,130,246,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  endIcon={<ArrowRight size={15} />}
                  sx={{
                    background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
                    color: 'white',
                    borderRadius: '12px',
                    px: 3,
                    py: 1.25,
                  }}
                >
                  Open Interactive Visualizer
                </Button>
              </Box>
            </Card>
          </Grid>

          {/* Quick Progress */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Card sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontFamily: 'var(--font-heading)' }}>
                📊 Quick Progress
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mb: 4 }}>
                {[
                  { label: 'Beginner', total: 4, done: Math.min(completedPatterns, 4), color: '#22C55E' },
                  { label: 'Intermediate', total: 5, done: Math.max(0, completedPatterns - 4), color: '#FBBF24' },
                  { label: 'Advanced', total: 8, done: 0, color: '#EF4444' },
                ].map(tier => (
                  <Box key={tier.label}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {tier.label}
                      </Typography>
                      <Typography variant="caption" sx={{ color: tier.color, fontWeight: 700 }}>
                        {tier.done}/{tier.total}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={(tier.done / tier.total) * 100}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: isDark ? 'background.default' : 'divider',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: tier.color,
                          borderRadius: 4,
                        },
                      }}
                    />
                  </Box>
                ))}
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: 'text.disabled', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', mb: 1.5, display: 'block' }}>
                  Recent Activity
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {popularProblems.slice(0, 3).map(p => (
                    <Box key={p.id} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 0.5 }}>
                      <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'primary.main', flexShrink: 0 }} />
                      <Typography variant="body2" sx={{ color: 'text.secondary', flexGrow: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {p.title}
                      </Typography>
                      <Chip
                        label={p.difficulty}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.625rem',
                          fontWeight: 700,
                          backgroundColor: p.difficulty === 'Easy' ? 'rgba(34,197,94,0.1)' : p.difficulty === 'Medium' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                          color: p.difficulty === 'Easy' ? 'success.main' : p.difficulty === 'Medium' ? 'warning.main' : 'error.main',
                          '& .MuiChip-label': { px: 1 },
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>

        {/* Pattern Grid Preview */}
        <Box component={motion.div} variants={itemVariants}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              Explore Patterns
            </Typography>
            <Button
              onClick={() => setCurrentPage('patterns')}
              endIcon={<ArrowRight size={14} />}
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                fontSize: '0.875rem',
                textTransform: 'none',
                p: 0,
                '&:hover': { background: 'none', color: 'primary.light' },
              }}
            >
              View all
            </Button>
          </Box>
          <Grid container spacing={2}>
            {recentPatterns.map((pattern, i) => (
              <Grid size={{ xs: 6, md: 3 }} key={pattern.id}>
                <Card
                  component={motion.button}
                  onClick={() => setCurrentPage(`pattern-${pattern.id}`)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.3)', borderColor: 'primary.main' }}
                  whileTap={{ scale: 0.97 }}
                  sx={{
                    p: 2,
                    textAlign: 'left',
                    cursor: 'pointer',
                    width: '100%',
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                  }}
                >
                  <Typography variant="h5" sx={{ mb: 1 }}>{pattern.icon}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
                    {pattern.name}
                  </Typography>
                  <Chip
                    label={pattern.difficulty}
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: '0.625rem',
                      fontWeight: 700,
                      backgroundColor: pattern.difficulty === 'Easy' ? 'rgba(34,197,94,0.1)' : pattern.difficulty === 'Medium' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                      color: pattern.difficulty === 'Easy' ? 'success.main' : pattern.difficulty === 'Medium' ? 'warning.main' : 'error.main',
                      '& .MuiChip-label': { px: 1 },
                    }}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Daily Challenge */}
        <Card
          component={motion.div}
          variants={itemVariants}
          sx={{
            p: 3,
            background: isDark
              ? 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(6,182,212,0.08))'
              : 'linear-gradient(135deg, rgba(34,197,94,0.03), rgba(6,182,212,0.03))',
            borderColor: isDark ? 'rgba(34,197,94,0.2)' : 'rgba(34,197,94,0.1)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  backgroundColor: 'rgba(34,197,94,0.15)',
                  border: '1px solid rgba(34,197,94,0.3)',
                  flexShrink: 0,
                }}
              >
                ⚡
              </Box>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Daily Challenge
                  </Typography>
                  <Clock size={12} style={{ color: 'var(--text-disabled)' }} />
                  <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                    Resets in 8h
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                  Maximum Sum Subarray of Size K
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.5 }}>
                  <Chip
                    label="Easy"
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: '0.625rem',
                      fontWeight: 700,
                      backgroundColor: 'rgba(34,197,94,0.1)',
                      color: 'success.main',
                      '& .MuiChip-label': { px: 1 },
                    }}
                  />
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Sliding Window • 50 XP
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Button
              variant="outlined"
              onClick={() => setCurrentPage('problem-max-sum-subarray-k')}
              component={motion.button}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              sx={{
                bgcolor: 'rgba(34,197,94,0.1)',
                borderColor: 'rgba(34,197,94,0.3)',
                color: 'success.main',
                fontWeight: 600,
                borderRadius: '12px',
                px: 3,
                '&:hover': {
                  bgcolor: 'rgba(34,197,94,0.2)',
                  borderColor: 'rgba(34,197,94,0.4)',
                },
              }}
            >
              Solve Now →
            </Button>
          </Box>
        </Card>
      </Box>
    </Box>
  );
};
export default Dashboard;
