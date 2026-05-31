import React from 'react';
import { Box, Typography, Button, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import type { Language, SlidingWindowStep } from '../../types';
import { SLIDING_WINDOW_CODE } from '../../utils/slidingWindow';
import { useAppTheme } from '../../theme';

const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'java', label: 'Java' },
  { id: 'cpp', label: 'C++' },
];

interface CodeVisualizerProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  step: SlidingWindowStep | null;
}

const CodeVisualizer: React.FC<CodeVisualizerProps> = ({ language, onLanguageChange, step }) => {
  const { code } = SLIDING_WINDOW_CODE[language];
  const { isDark } = useAppTheme();
  const lines = code.split('\n');
  const highlightedLines = step?.highlightedCodeLines[language] || [];

  return (
    <Box
      sx={{
        borderRadius: 4,
        overflow: 'hidden',
        background: '#0D1117', // Force dark editor background regardless of theme
        border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
        boxShadow: isDark ? '0 4px 20px rgba(0,0,0,0.2)' : '0 4px 20px rgba(148,163,184,0.06)',
      }}
    >
      {/* Language Tabs */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2.5,
          py: 1.5,
          background: '#161B22',
          borderBottom: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
          flexWrap: 'wrap',
        }}
      >
        <Box sx={{ display: 'flex', gap: 1 }}>
          {LANGUAGES.map(lang => {
            const isSelected = language === lang.id;
            return (
              <Button
                key={lang.id}
                onClick={() => onLanguageChange(lang.id)}
                component={motion.button}
                whileTap={{ scale: 0.96 }}
                size="small"
                sx={{
                  px: 2,
                  py: 0.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '0.8rem',
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 600,
                  backgroundColor: isSelected ? 'rgba(59,130,246,0.18)' : 'transparent',
                  color: isSelected ? '#60A5FA' : '#8B949E',
                  border: `1px solid ${isSelected ? 'rgba(59,130,246,0.3)' : 'transparent'}`,
                  '&:hover': {
                    backgroundColor: isSelected ? 'rgba(59,130,246,0.25)' : 'rgba(255,255,255,0.05)',
                    color: isSelected ? '#60A5FA' : '#C9D1D9',
                  },
                }}
              >
                {lang.label}
              </Button>
            );
          })}
        </Box>

        {step && highlightedLines.length > 0 && (
          <Chip
            label={`Line ${highlightedLines.join(', ')} executing`}
            size="small"
            sx={{
              ml: 'auto',
              height: 22,
              fontSize: '0.7rem',
              fontWeight: 700,
              background: 'rgba(59,130,246,0.15)',
              color: '#60A5FA',
              border: '1px solid rgba(59,130,246,0.2)',
              fontFamily: '"JetBrains Mono", monospace',
            }}
          />
        )}
      </Box>

      {/* Code Lines */}
      <Box sx={{ p: 2.5, overflowX: 'auto' }}>
        <Box
          component="pre"
          sx={{
            m: 0,
            fontSize: '0.875rem',
            fontFamily: '"JetBrains Mono", monospace',
            lineHeight: 1.8,
            color: '#C9D1D9',
          }}
        >
          {lines.map((line, i) => {
            const lineNum = i + 1;
            const isHighlighted = highlightedLines.includes(lineNum);
            return (
              <Box
                key={`${language}-${i}`}
                component={motion.div}
                animate={{
                  background: isHighlighted ? 'rgba(59,130,246,0.12)' : 'transparent',
                }}
                transition={{ duration: 0.3 }}
                sx={{
                  display: 'flex',
                  alignItems: 'start',
                  borderRadius: 1,
                  px: 1.5,
                  mx: -1.5,
                  borderLeft: `3px solid ${isHighlighted ? '#3B82F6' : 'transparent'}`,
                }}
              >
                {/* Line number */}
                <Typography
                  component="span"
                  sx={{
                    userSelect: 'none',
                    mr: 3,
                    width: 20,
                    textAlign: 'right',
                    flexShrink: 0,
                    mt: '2px',
                    color: isHighlighted ? '#3B82F6' : '#484F58',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    fontFamily: '"JetBrains Mono", monospace',
                  }}
                >
                  {lineNum}
                </Typography>

                {/* Code content */}
                <Typography
                  component="span"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: 'inherit',
                    color: isHighlighted ? '#93C5FD' : '#8B949E',
                    whiteSpace: 'pre',
                  }}
                >
                  {tokenizeLine(line)}
                </Typography>

                {/* Highlight arrow pulse */}
                {isHighlighted && (
                  <Box
                    component={motion.span}
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    sx={{
                      ml: 'auto',
                      fontSize: '0.75rem',
                      pl: 2,
                      flexShrink: 0,
                      color: '#60A5FA',
                      fontFamily: '"JetBrains Mono", monospace',
                      fontWeight: 600,
                      opacity: 0.8,
                    }}
                  >
                    &larr; active step
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

function tokenizeLine(line: string): React.ReactNode {
  // Simple tokenizer for visual highlighting
  const parts: React.ReactNode[] = [];

  // Comments (# or //)
  const commentMatch = line.match(/^(\s*)(#.*|\/\/.*)$/);
  if (commentMatch) {
    return (
      <>
        <span style={{ color: 'transparent' }}>{commentMatch[1]}</span>
        <span style={{ color: '#8B949E', fontStyle: 'italic', opacity: 0.75 }}>{commentMatch[2]}</span>
      </>
    );
  }

  // Keywords
  const processed = line
    .replace(/(def|return|for|in|range|int|string|String|public|void|vector|function|let|const|var|if|else|while|new|class)\b/g,
      (m) => `\x00keyword\x00${m}\x00end\x00`)
    .replace(/(".*?"|'.*?'|`.*?`)/g,
      (m) => `\x00string\x00${m}\x00end\x00`)
    .replace(/\b(\d+)\b/g,
      (m) => `\x00number\x00${m}\x00end\x00`);

  const tokens = processed.split('\x00');
  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i];
    if (t === 'keyword') {
      parts.push(<span key={i} style={{ color: '#FF7B72', fontWeight: 600 }}>{tokens[i + 1]}</span>);
      i += 3;
    } else if (t === 'string') {
      parts.push(<span key={i} style={{ color: '#A5D6FF' }}>{tokens[i + 1]}</span>);
      i += 3;
    } else if (t === 'number') {
      parts.push(<span key={i} style={{ color: '#79C0FF' }}>{tokens[i + 1]}</span>);
      i += 3;
    } else {
      parts.push(<span key={i} style={{ color: '#C9D1D9' }}>{t}</span>);
      i++;
    }
  }

  return <>{parts}</>;
}

export default CodeVisualizer;
