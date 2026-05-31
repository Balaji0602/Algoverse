import React from 'react';
import { Box, Typography, Card, CardContent, Grid, Chip, LinearProgress } from '@mui/material';
import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';
import { useAppStore } from '../store/appStore';
import { useAppTheme } from '../theme';

const RARITY_STYLES = {
  common: { bg: 'rgba(148,163,184,0.06)', border: 'rgba(148,163,184,0.2)', glow: 'rgba(148,163,184,0.1)', label: 'Common', color: '#94A3B8' },
  rare: { bg: 'rgba(59,130,246,0.06)', border: 'rgba(59,130,246,0.25)', glow: 'rgba(59,130,246,0.15)', label: 'Rare', color: '#60A5FA' },
  epic: { bg: 'rgba(139,92,246,0.06)', border: 'rgba(139,92,246,0.25)', glow: 'rgba(139,92,246,0.15)', label: 'Epic', color: '#A78BFA' },
  legendary: { bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.25)', glow: 'rgba(245,158,11,0.15)', label: 'Legendary', color: '#FCD34D' },
};

const Achievements: React.FC = () => {
  const { unlockedAchievements, totalXP } = useAppStore();
  const { isDark } = useAppTheme();
  const unlockedCount = unlockedAchievements.length;
  const totalCount = achievements.length;
  const progressPct = (unlockedCount / totalCount) * 100;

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
          Achievements
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          {unlockedCount} of {totalCount} unlocked
        </Typography>
      </Box>

      {/* Progress Overview */}
      <Card
        sx={{
          mb: 4,
          position: 'relative',
          overflow: 'hidden',
          background: isDark
            ? 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(139,92,246,0.12) 100%)'
            : 'linear-gradient(135deg, rgba(59,130,246,0.05) 0%, rgba(139,92,246,0.05) 100%)',
          borderColor: isDark ? 'rgba(59,130,246,0.2)' : 'rgba(59,130,246,0.1)',
        }}
      >
        <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          <Box
            sx={{
              position: 'absolute',
              top: -32,
              right: -32,
              width: 160,
              height: 160,
              borderRadius: '50%',
              opacity: 0.1,
              background: 'radial-gradient(circle, #F59E0B, transparent)',
            }}
          />
        </Box>
        <CardContent sx={{ p: { xs: 2.5, md: 3 }, position: 'relative', display: 'flex', alignItems: 'center', gap: 3, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
          <Box sx={{ textAlign: 'center', flexShrink: 0 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                fontFamily: 'var(--font-heading)',
                fontSize: '2.5rem',
                background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {unlockedCount}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>Unlocked</Typography>
          </Box>

          <Box sx={{ flexGrow: 1, minWidth: 0, width: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                Overall Progress
              </Typography>
              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 700 }}>
                {Math.round(progressPct)}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progressPct}
              sx={{
                height: 10,
                borderRadius: 5,
                bgcolor: isDark ? 'background.default' : 'divider',
                '& .MuiLinearProgress-bar': {
                  background: 'linear-gradient(90deg, #3B82F6, #8B5CF6, #F59E0B)',
                  borderRadius: 5,
                },
              }}
            />
          </Box>

          <Box sx={{ textAlign: 'center', flexShrink: 0 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'warning.main', fontFamily: 'var(--font-heading)' }}>
              {totalXP.toLocaleString()}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>Total XP</Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Achievement Grid */}
      <Grid container spacing={2}>
        {achievements.map((achievement, i) => {
          const isUnlocked = unlockedAchievements.includes(achievement.id);
          const rarity = RARITY_STYLES[achievement.rarity];

          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={achievement.id}>
              <Card
                component={motion.div}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                whileHover={isUnlocked ? { y: -4, boxShadow: `0 12px 32px ${rarity.glow}` } : { y: -2 }}
                sx={{
                  position: 'relative',
                  overflow: 'hidden',
                  p: 2.5,
                  bgcolor: isUnlocked ? rarity.bg : 'background.paper',
                  borderColor: isUnlocked ? rarity.border : 'divider',
                  boxShadow: isUnlocked ? `0 4px 16px ${rarity.glow}` : 'none',
                  opacity: isUnlocked ? 1 : 0.65,
                  height: '100%',
                }}
              >
                {/* Shimmer effect for unlocked */}
                {isUnlocked && (
                  <Box
                    component={motion.div}
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      pointerEvents: 'none',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
                      transform: 'skewX(-20deg)',
                    }}
                  />
                )}

                <Box sx={{ display: 'flex', alignItems: 'start', gap: 2 }}>
                  {/* Badge Icon */}
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.75rem',
                      flexShrink: 0,
                      position: 'relative',
                      background: isUnlocked ? 'background.paper' : 'background.default',
                      border: '1px solid',
                      borderColor: isUnlocked ? rarity.border : 'divider',
                      filter: isUnlocked ? 'none' : 'grayscale(100%) opacity(0.4)',
                    }}
                  >
                    {isUnlocked ? achievement.icon : '🔒'}
                    {isUnlocked && (
                      <Box
                        component={motion.div}
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        sx={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '16px',
                          border: '1px solid',
                          borderColor: rarity.color,
                          opacity: 0.3,
                        }}
                      />
                    )}
                  </Box>

                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    {/* Rarity & XP */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: rarity.color, textTransform: 'uppercase', fontSize: '0.625rem' }}>
                        {rarity.label}
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'warning.main', fontSize: '0.625rem' }}>
                        +{achievement.xp} XP
                      </Typography>
                    </Box>

                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 700,
                        mb: 0.5,
                        fontFamily: 'var(--font-heading)',
                        color: isUnlocked ? 'text.primary' : 'text.secondary',
                      }}
                    >
                      {achievement.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem', lineHeight: 1.5 }}>
                      {isUnlocked ? achievement.description : achievement.requirement}
                    </Typography>
                  </Box>
                </Box>

                {isUnlocked && (
                  <Box
                    component={motion.div}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    sx={{ mt: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}
                  >
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: rarity.color }} />
                    <Typography variant="caption" sx={{ color: rarity.color, fontWeight: 700 }}>
                      Unlocked
                    </Typography>
                  </Box>
                )}
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default Achievements;
