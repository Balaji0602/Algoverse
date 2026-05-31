import React, { useState } from 'react';
import { Box, Typography, Button, Card, CardContent, Grid, Chip, Switch, ButtonGroup, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Trash2, Palette, Code2, Zap, Sun, Moon, Monitor } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useAnimationStore } from '../store/animationStore';
import { useAppTheme } from '../theme';
import type { AnimationSpeed } from '../types';

const Settings: React.FC = () => {
  const { streak, totalSolved, totalXP } = useAppStore();
  const { speed, setSpeed } = useAnimationStore();
  const { mode, setMode, isDark } = useAppTheme();
  const [accentColor, setAccentColor] = useState('#3B82F6');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  return (
    <Box sx={{ maxWidth: 960, mx: 'auto', p: 3, py: 4 }}>
      {/* Page Title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 48,
            height: 48,
            borderRadius: 3,
            background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
            border: `1px solid ${isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
            color: 'primary.main',
          }}
        >
          <SettingsIcon size={22} />
        </Box>
        <Typography variant="h4" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
          Settings
        </Typography>
      </Box>

      <Stack spacing={3}>
        {/* Theme Settings (Light/Dark/System) */}
        <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
              {isDark ? (
                <Moon size={20} style={{ color: '#8B5CF6' }} />
              ) : (
                <Sun size={20} style={{ color: '#F59E0B' }} />
              )}
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.125rem', fontFamily: 'Poppins, sans-serif' }}>
                Appearance & Theme
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Customize your viewing preference. Choose between Light, Dark, or automatically match your system settings.
            </Typography>

            <Grid container spacing={2}>
              {([
                { id: 'light', label: 'Light Mode', icon: <Sun size={16} /> },
                { id: 'dark', label: 'Dark Mode', icon: <Moon size={16} /> },
                { id: 'system', label: 'System', icon: <Monitor size={16} /> },
              ] as const).map(themeOption => {
                const isActive = mode === themeOption.id;
                return (
                  <Grid size={{ xs: 12, sm: 4 }} key={themeOption.id}>
                    <Button
                      fullWidth
                      onClick={() => setMode(themeOption.id)}
                      component={motion.button}
                      whileTap={{ scale: 0.98 }}
                      variant={isActive ? 'contained' : 'outlined'}
                      startIcon={themeOption.icon}
                      sx={{
                        py: 1.5,
                        borderRadius: 3,
                        fontWeight: 600,
                        borderWidth: 1.5,
                        borderColor: isActive
                          ? 'primary.main'
                          : isDark
                          ? 'rgba(255, 255, 255, 0.1)'
                          : 'rgba(0, 0, 0, 0.1)',
                        background: isActive
                          ? isDark
                            ? 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)'
                            : 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)'
                          : 'transparent',
                        color: isActive
                          ? '#FFFFFF'
                          : 'text.secondary',
                        '&:hover': {
                          borderWidth: 1.5,
                          borderColor: 'primary.main',
                          background: isActive
                            ? isDark
                              ? 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)'
                              : 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)'
                            : isDark
                            ? 'rgba(255, 255, 255, 0.05)'
                            : 'rgba(0, 0, 0, 0.02)',
                        },
                      }}
                    >
                      {themeOption.label}
                    </Button>
                  </Grid>
                );
              })}
            </Grid>
          </CardContent>
        </Card>

        {/* Animation Speed */}
        <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <Zap size={20} style={{ color: isDark ? '#3B82F6' : '#2563EB' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.125rem', fontFamily: 'Poppins, sans-serif' }}>
                Animation Speed
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Adjust the playback speed of sorting, searching, and sliding window visualizations.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              {([0.5, 1, 2, 4] as AnimationSpeed[]).map(s => (
                <Button
                  key={s}
                  onClick={() => setSpeed(s)}
                  component={motion.button}
                  whileTap={{ scale: 0.95 }}
                  variant="outlined"
                  sx={{
                    px: 3,
                    py: 1,
                    borderRadius: 2.5,
                    borderWidth: 1.5,
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 700,
                    borderColor: speed === s ? 'primary.main' : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    backgroundColor: speed === s ? (isDark ? 'rgba(59,130,246,0.12)' : 'rgba(37,99,235,0.06)') : 'transparent',
                    color: speed === s ? 'primary.main' : 'text.secondary',
                    '&:hover': {
                      borderWidth: 1.5,
                      borderColor: 'primary.main',
                      backgroundColor: speed === s ? (isDark ? 'rgba(59,130,246,0.18)' : 'rgba(37,99,235,0.1)') : isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                    },
                  }}
                >
                  {s}x
                </Button>
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Preferred Language */}
        <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <Code2 size={20} style={{ color: isDark ? '#8B5CF6' : '#7C3AED' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.125rem', fontFamily: 'Poppins, sans-serif' }}>
                Preferred Code Language
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Select the coding language used to display algorithm implementations and highlight lines during runs.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              {['Python', 'JavaScript', 'Java', 'C++'].map(lang => (
                <Button
                  key={lang}
                  component={motion.button}
                  whileTap={{ scale: 0.95 }}
                  variant="outlined"
                  sx={{
                    px: 3,
                    py: 1,
                    borderRadius: 2.5,
                    borderWidth: 1.5,
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 700,
                    // Keep Python active as simple mockup language
                    borderColor: lang === 'Python' ? 'secondary.main' : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    backgroundColor: lang === 'Python' ? (isDark ? 'rgba(139,92,246,0.12)' : 'rgba(124,58,237,0.06)') : 'transparent',
                    color: lang === 'Python' ? 'secondary.main' : 'text.secondary',
                    '&:hover': {
                      borderWidth: 1.5,
                      borderColor: 'secondary.main',
                      backgroundColor: lang === 'Python' ? (isDark ? 'rgba(139,92,246,0.18)' : 'rgba(124,58,237,0.1)') : isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                    },
                  }}
                >
                  {lang}
                </Button>
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Accent Color picker */}
        <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <Palette size={20} style={{ color: isDark ? '#F59E0B' : '#D97706' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.125rem', fontFamily: 'Poppins, sans-serif' }}>
                Brand Accent Color
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Select a brand color configuration for active cards, visual highlights, and system badges.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
              {['#3B82F6', '#8B5CF6', '#06B6D4', '#22C55E', '#F59E0B', '#EF4444', '#EC4899'].map(color => (
                <Box
                  key={color}
                  onClick={() => setAccentColor(color)}
                  component={motion.div}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: color,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: accentColor === color ? '2.5px solid white' : '2.5px solid transparent',
                    boxShadow: accentColor === color
                      ? `0 0 0 2px ${color}, 0 4px 12px ${color}60`
                      : 'none',
                    transition: 'border 0.2s, box-shadow 0.2s',
                  }}
                />
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.125rem', fontFamily: 'Poppins, sans-serif', mb: 2.5 }}>
              Your Progress Statistics
            </Typography>

            <Grid container spacing={2.5}>
              {[
                { label: 'Problems Solved', value: totalSolved, color: isDark ? '#3B82F6' : '#2563EB', bg: 'rgba(59,130,246,0.06)' },
                { label: 'Day Streak', value: `${streak} Days`, color: isDark ? '#F59E0B' : '#D97706', bg: 'rgba(245,158,11,0.06)' },
                { label: 'Total XP Earned', value: totalXP.toLocaleString(), color: isDark ? '#22C55E' : '#16A34A', bg: 'rgba(34,197,94,0.06)' },
              ].map(stat => (
                <Grid size={{ xs: 12, sm: 4 }} key={stat.label}>
                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: 3,
                      textAlign: 'center',
                      background: isDark ? '#111A2E' : '#FFFFFF',
                      border: `1px solid ${isDark ? 'rgba(255,255,255,0.04)' : '#E2E8F0'}`,
                      boxShadow: isDark ? 'none' : '0 2px 4px rgba(148,163,184,0.05)',
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 800,
                        mb: 0.5,
                        color: stat.color,
                        fontFamily: 'Poppins, sans-serif',
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      {stat.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card
          sx={{
            background: isDark ? 'rgba(239, 68, 68, 0.03)' : 'rgba(220, 38, 38, 0.01)',
            borderColor: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(220, 38, 38, 0.15)',
            borderWidth: 1,
            borderStyle: 'solid',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <Trash2 size={20} style={{ color: isDark ? '#EF4444' : '#DC2626' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.125rem', fontFamily: 'Poppins, sans-serif', color: isDark ? '#EF4444' : '#DC2626' }}>
                Danger Zone
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Reset all solved problems, streak stats, bookmarks, and achievements. This action is irreversible.
            </Typography>

            {!showResetConfirm ? (
              <Button
                onClick={() => setShowResetConfirm(true)}
                component={motion.button}
                whileTap={{ scale: 0.97 }}
                variant="outlined"
                color="error"
                sx={{
                  borderRadius: 2.5,
                  fontWeight: 600,
                  borderWidth: 1.5,
                  borderColor: isDark ? 'rgba(239,68,68,0.3)' : 'rgba(220,38,38,0.2)',
                  color: isDark ? '#EF4444' : '#DC2626',
                  '&:hover': {
                    borderWidth: 1.5,
                    backgroundColor: isDark ? 'rgba(239,68,68,0.08)' : 'rgba(220,38,38,0.04)',
                    borderColor: isDark ? '#EF4444' : '#DC2626',
                  },
                }}
              >
                Reset All Progress
              </Button>
            ) : (
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  onClick={() => {
                    localStorage.removeItem('algoverse-storage');
                    window.location.reload();
                  }}
                  component={motion.button}
                  whileTap={{ scale: 0.97 }}
                  variant="contained"
                  color="error"
                  sx={{
                    borderRadius: 2.5,
                    fontWeight: 600,
                    background: isDark ? '#EF4444' : '#DC2626',
                    boxShadow: '0 4px 14px rgba(220,38,38,0.2)',
                  }}
                >
                  Yes, Reset Everything
                </Button>
                <Button
                  onClick={() => setShowResetConfirm(false)}
                  component={motion.button}
                  whileTap={{ scale: 0.97 }}
                  variant="outlined"
                  sx={{
                    borderRadius: 2.5,
                    fontWeight: 600,
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    color: 'text.secondary',
                    '&:hover': {
                      backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                    },
                  }}
                >
                  Cancel
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
};

export default Settings;
