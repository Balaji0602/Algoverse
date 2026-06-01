import React from 'react';
import { motion } from 'framer-motion';
import { Box, Typography, Tooltip, IconButton } from '@mui/material';
import {
  LayoutDashboard,
  BookOpen,
  Code2,
  Map,
  Trophy,
  Bookmark,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  Target,
  Terminal,
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { useAppTheme } from '../../theme';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'patterns', label: 'Patterns', icon: <BookOpen size={20} /> },
  { id: 'problems', label: 'Problems', icon: <Code2 size={20} /> },
  { id: 'roadmap', label: 'Roadmap', icon: <Map size={20} /> },
  { id: 'trainer', label: 'Pattern Trainer', icon: <Target size={20} /> },
  { id: 'interview', label: 'Mock Interview', icon: <Terminal size={20} /> },
  { id: 'achievements', label: 'Achievements', icon: <Trophy size={20} /> },
  { id: 'bookmarks', label: 'Bookmarks', icon: <Bookmark size={20} /> },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const { currentPage, setCurrentPage, streak, totalXP } = useAppStore();
  const { isDark } = useAppTheme();

  return (
    <Box
      component={motion.aside}
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        flexShrink: 0,
        overflow: 'hidden',
        background: isDark
          ? 'linear-gradient(180deg, #0D1424 0%, #0F172A 100%)'
          : 'linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)',
        borderRight: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          height: 64,
          px: 2,
          flexShrink: 0,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box
          component={motion.div}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            width: '100%',
            justifyContent: collapsed ? 'center' : 'flex-start',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 36,
              height: 36,
              borderRadius: '12px',
              flexShrink: 0,
              background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
              boxShadow: '0 0 16px rgba(59,130,246,0.4)',
            }}
          >
            <Zap size={18} className="text-white" />
          </Box>
          {!collapsed && (
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: 'text.primary',
                fontFamily: 'var(--font-heading)',
              }}
            >
              AlgoVerse
            </Typography>
          )}
        </Box>
      </Box>

      {/* Navigation */}
      <Box
        component="nav"
        sx={{
          flex: 1,
          px: 1,
          py: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 0.5,
          overflowY: 'auto',
        }}
      >
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <Tooltip
              key={item.id}
              title={collapsed ? item.label : ''}
              placement="right"
              arrow
            >
              <Box
                component={motion.button}
                onClick={() => setCurrentPage(item.id)}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                sx={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: collapsed ? 0 : 1.5,
                  borderRadius: '12px',
                  py: 1.25,
                  px: collapsed ? 0 : 1.5,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  cursor: 'pointer',
                  border: 'none',
                  outline: 'none',
                  position: 'relative',
                  backgroundColor: isActive
                    ? 'rgba(59, 130, 246, 0.12)'
                    : 'transparent',
                  color: isActive ? 'primary.main' : 'text.secondary',
                  transition: 'background-color 150ms, color 150ms',
                  '&:hover': {
                    backgroundColor: isActive
                      ? 'rgba(59, 130, 246, 0.18)'
                      : 'rgba(148, 163, 184, 0.1)',
                    color: 'text.primary',
                  },
                }}
              >
                {/* Active indicator */}
                {isActive && (
                  <Box
                    component={motion.div}
                    layoutId="active-indicator"
                    sx={{
                      position: 'absolute',
                      left: 0,
                      top: '25%',
                      width: 4,
                      height: '50%',
                      borderRadius: '0 4px 4px 0',
                      backgroundColor: 'primary.main',
                    }}
                  />
                )}

                <Box
                  component="span"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0,
                    color: isActive ? 'primary.main' : 'text.disabled',
                  }}
                >
                  {item.icon}
                </Box>

                {!collapsed && (
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: isActive ? 600 : 500,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.label}
                  </Typography>
                )}
              </Box>
            </Tooltip>
          );
        })}
      </Box>

      {/* Divider */}
      <Box sx={{ borderTop: '1px solid', borderColor: 'divider', mx: 1.5 }} />

      {/* Settings */}
      <Box sx={{ px: 1, py: 1.5 }}>
        <Box
          component={motion.button}
          onClick={() => setCurrentPage('settings')}
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.98 }}
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: collapsed ? 0 : 1.5,
            borderRadius: '12px',
            py: 1.25,
            px: collapsed ? 0 : 1.5,
            justifyContent: collapsed ? 'center' : 'flex-start',
            cursor: 'pointer',
            border: 'none',
            outline: 'none',
            backgroundColor: currentPage === 'settings' ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
            color: currentPage === 'settings' ? 'primary.main' : 'text.disabled',
            transition: 'background-color 150ms, color 150ms',
            '&:hover': {
              backgroundColor: 'rgba(148, 163, 184, 0.1)',
              color: 'text.primary',
            },
          }}
        >
          <Settings size={20} />
          {!collapsed && (
            <Typography variant="body2" sx={{ fontWeight: currentPage === 'settings' ? 600 : 500 }}>
              Settings
            </Typography>
          )}
        </Box>
      </Box>

      {/* User stats */}
      {!collapsed && (
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          sx={{
            m: 1.5,
            p: 1.5,
            borderRadius: '12px',
            backgroundColor: isDark ? 'rgba(59, 130, 246, 0.06)' : 'rgba(59, 130, 246, 0.03)',
            border: '1px solid',
            borderColor: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'between', mb: 1, width: '100%' }}>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 500, flex: 1 }}>
              Your Stats
            </Typography>
            <Typography variant="caption" sx={{ color: 'warning.main', fontWeight: 700 }}>
              🔥 {streak} day streak
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'primary.main' }} />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              {totalXP.toLocaleString()} XP
            </Typography>
          </Box>
        </Box>
      )}

      {/* Collapse Toggle */}
      <IconButton
        onClick={onToggle}
        size="small"
        sx={{
          position: 'absolute',
          right: 4,
          top: 76,
          width: 24,
          height: 24,
          backgroundColor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          color: 'text.secondary',
          boxShadow: 2,
          '&:hover': {
            backgroundColor: 'background.paper',
            borderColor: 'primary.main',
          },
          zIndex: 10,
        }}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </IconButton>
    </Box>
  );
};

export default Sidebar;
