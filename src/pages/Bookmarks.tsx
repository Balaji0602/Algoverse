import React from 'react';
import { Box, Typography, Button, Card, CardContent, Chip, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import { Bookmark, BookmarkX, ArrowRight, Compass } from 'lucide-react';
import { problems } from '../data/problems';
import { useAppStore } from '../store/appStore';
import { useAppTheme } from '../theme';

const Bookmarks: React.FC = () => {
  const { bookmarks, toggleBookmark, setCurrentPage } = useAppStore();
  const { isDark } = useAppTheme();
  const bookmarkedProblems = problems.filter(p => bookmarks.includes(p.id));

  if (bookmarkedProblems.length === 0) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          minHeight: '60vh',
          textAlign: 'center',
          gap: 3,
          p: 3,
        }}
      >
        <Box
          component={motion.div}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 96,
            height: 96,
            borderRadius: '50%',
            background: isDark ? 'rgba(59, 130, 246, 0.08)' : 'rgba(59, 130, 246, 0.04)',
            border: `2px dashed ${isDark ? 'rgba(59, 130, 246, 0.25)' : 'rgba(59, 130, 246, 0.15)'}`,
            mb: 1,
          }}
        >
          <Bookmark size={44} style={{ color: isDark ? '#3B82F6' : '#2563EB' }} />
        </Box>
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              fontFamily: 'Poppins, sans-serif',
              mb: 1.5,
              color: 'text.primary',
            }}
          >
            No Bookmarks Yet
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              maxWidth: 320,
              mx: 'auto',
              mb: 3,
            }}
          >
            Bookmark problems you want to revisit or study later during your learning journey.
          </Typography>
        </Box>
        <Button
          component={motion.button}
          onClick={() => setCurrentPage('problems')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          variant="contained"
          size="large"
          startIcon={<Compass size={18} />}
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: 3,
            background: isDark
              ? 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)'
              : 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
            boxShadow: isDark
              ? '0 4px 20px rgba(59, 130, 246, 0.25)'
              : '0 4px 20px rgba(37, 99, 235, 0.15)',
          }}
        >
          Browse Problems
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 960, mx: 'auto', p: 3, py: 4 }}>
      {/* Header section */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          mb: 4,
        }}
      >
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
          <Bookmark size={22} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontFamily: 'Poppins, sans-serif',
              fontSize: { xs: '1.75rem', sm: '2.25rem' },
            }}
          >
            Bookmarks
          </Typography>
          <Chip
            label={bookmarkedProblems.length}
            size="small"
            color="primary"
            sx={{
              fontWeight: 700,
              fontSize: '0.75rem',
              height: 22,
              px: 0.5,
            }}
          />
        </Box>
      </Box>

      {/* Bookmarked list */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {bookmarkedProblems.map((problem, i) => {
          const isEasy = problem.difficulty === 'Easy';
          const isMedium = problem.difficulty === 'Medium';
          const diffColor = isEasy
            ? 'success'
            : isMedium
            ? 'warning'
            : 'error';

          return (
            <Card
              key={problem.id}
              component={motion.div}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              whileHover={{
                y: -2,
                borderColor: isDark ? 'rgba(59, 130, 246, 0.3)' : 'rgba(37, 99, 235, 0.2)',
                boxShadow: isDark
                  ? '0 6px 20px rgba(15, 23, 42, 0.6)'
                  : '0 6px 20px rgba(148, 163, 184, 0.12)',
              }}
              sx={{
                background: isDark ? '#1E293B' : '#F8FAFC',
                border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <CardContent
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: { xs: 2, sm: 3 },
                  p: { xs: 2, sm: '20px !important' },
                }}
              >
                {/* Text and badges */}
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1, flexWrap: 'wrap' }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontSize: { xs: '1rem', sm: '1.125rem' },
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      {problem.title}
                    </Typography>
                    <Chip
                      label={problem.difficulty}
                      size="small"
                      color={diffColor}
                      sx={{
                        height: 20,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        backgroundColor: isDark
                          ? `rgba(${isEasy ? '34,197,94' : isMedium ? '245,158,11' : '239,68,68'}, 0.15)`
                          : `rgba(${isEasy ? '22,163,74' : isMedium ? '217,119,6' : '220,38,38'}, 0.08)`,
                        color: isDark
                          ? isEasy ? '#4ADE80' : isMedium ? '#FBBF24' : '#F87171'
                          : isEasy ? '#16A34A' : isMedium ? '#D97706' : '#DC2626',
                        border: `1px solid rgba(${isEasy ? '34,197,94' : isMedium ? '245,158,11' : '239,68,68'}, 0.2)`,
                      }}
                    />
                  </Box>
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      fontFamily: '"JetBrains Mono", monospace',
                      letterSpacing: -0.2,
                    }}
                  >
                    {problem.timeComplexity} &middot; {problem.spaceComplexity}
                  </Typography>
                </Box>

                {/* Actions */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Button
                    onClick={() => setCurrentPage(`problem-${problem.id}`)}
                    variant="outlined"
                    size="small"
                    endIcon={<ArrowRight size={14} />}
                    sx={{
                      borderRadius: 2.5,
                      borderWidth: 1.5,
                      borderColor: isDark ? 'rgba(59, 130, 246, 0.25)' : 'rgba(37, 99, 235, 0.2)',
                      color: isDark ? '#60A5FA' : '#2563EB',
                      backgroundColor: isDark ? 'rgba(59,130,246,0.06)' : 'rgba(37,99,235,0.02)',
                      fontFamily: 'Inter, sans-serif',
                      '&:hover': {
                        borderWidth: 1.5,
                        borderColor: 'primary.main',
                        backgroundColor: isDark ? 'rgba(59,130,246,0.12)' : 'rgba(37,99,235,0.06)',
                      },
                    }}
                  >
                    View
                  </Button>
                  <IconButton
                    onClick={() => toggleBookmark(problem.id)}
                    size="medium"
                    sx={{
                      borderRadius: 2.5,
                      backgroundColor: isDark ? 'rgba(239,68,68,0.08)' : 'rgba(220,38,38,0.04)',
                      border: `1px solid ${isDark ? 'rgba(239,68,68,0.2)' : 'rgba(220,38,38,0.1)'}`,
                      color: isDark ? '#EF4444' : '#DC2626',
                      transition: 'all 0.2s',
                      '&:hover': {
                        backgroundColor: isDark ? 'rgba(239,68,68,0.18)' : 'rgba(220,38,38,0.08)',
                        borderColor: isDark ? '#EF4444' : '#DC2626',
                      },
                    }}
                  >
                    <BookmarkX size={16} />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default Bookmarks;
