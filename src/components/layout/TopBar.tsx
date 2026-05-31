import React, { useState } from 'react';
import { Box, Typography, IconButton, Badge, InputBase } from '@mui/material';
import { motion } from 'framer-motion';
import { Search, Bell, Zap } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { useAppTheme } from '../../theme';

const PAGE_LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  patterns: 'Pattern Library',
  problems: 'Problems',
  roadmap: 'Learning Roadmap',
  achievements: 'Achievements',
  bookmarks: 'Bookmarks',
  settings: 'Settings',
};

interface TopBarProps {
  sidebarCollapsed: boolean;
}

const TopBar: React.FC<TopBarProps> = ({ sidebarCollapsed: _ }) => {
  const { currentPage, totalSolved, streak } = useAppStore();
  const { isDark } = useAppTheme();
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <Box
      component="header"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
        px: 3,
        flexShrink: 0,
        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Page Title */}
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.2,
          }}
        >
          {PAGE_LABELS[currentPage] || currentPage}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            fontSize: '0.75rem',
          }}
        >
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </Typography>
      </Box>

      {/* Right Controls */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        {/* Search */}
        <Box
          component={motion.div}
          animate={{ width: searchFocused ? 260 : 200 }}
          transition={{ duration: 0.2 }}
          sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              pointerEvents: 'none',
              color: searchFocused ? 'var(--primary)' : 'var(--text-secondary)',
              transition: 'color 150ms',
            }}
          />
          <InputBase
            placeholder="Search patterns, problems..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            sx={{
              width: '100%',
              pl: 5,
              pr: 2,
              py: 0.5,
              fontSize: '0.875rem',
              borderRadius: '12px',
              backgroundColor: 'background.paper',
              border: '1px solid',
              borderColor: searchFocused ? 'primary.main' : 'divider',
              color: 'text.primary',
              transition: 'border-color 150ms',
              height: 38,
            }}
          />
        </Box>

        {/* Streak Badge */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: 1.5,
            py: 0.75,
            borderRadius: '12px',
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
          }}
        >
          <span style={{ fontSize: '0.875rem' }}>🔥</span>
          <Typography variant="body2" sx={{ fontWeight: 600, color: 'warning.main' }}>
            {streak}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            days
          </Typography>
        </Box>

        {/* XP Badge */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: 1.5,
            py: 0.75,
            borderRadius: '12px',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
          }}
        >
          <Zap size={14} style={{ color: '#3B82F6' }} />
          <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
            {totalSolved}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            solved
          </Typography>
        </Box>

        {/* Notification Bell */}
        <IconButton
          sx={{
            width: 38,
            height: 38,
            borderRadius: '12px',
            backgroundColor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            color: 'text.secondary',
            '&:hover': {
              backgroundColor: 'rgba(148, 163, 184, 0.1)',
            },
          }}
        >
          <Badge
            variant="dot"
            color="error"
            sx={{
              '& .MuiBadge-badge': {
                backgroundColor: 'error.main',
              },
            }}
          >
            <Bell size={16} />
          </Badge>
        </IconButton>

        {/* Avatar */}
        <Box
          component={motion.div}
          whileHover={{ scale: 1.05 }}
          sx={{
            width: 38,
            height: 38,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.875rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            color: 'white',
            boxShadow: '0 4px 10px rgba(59, 130, 246, 0.2)',
          }}
        >
          AV
        </Box>
      </Box>
    </Box>
  );
};

export default TopBar;
