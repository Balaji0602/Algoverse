import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Divider, Chip, LinearProgress, Stack, Paper, TextField, Alert, AlertTitle } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppTheme } from '../theme';
import { Timer, Lightbulb, Play, AlertCircle, Award, RefreshCw, Layers, CheckCircle2 } from 'lucide-react';

interface MockProblem {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  hints: string[];
  optimalComplexity: { time: string; space: string };
  defaultCode: string;
  expectedOutput: string;
}

const INTERVIEW_PROBLEM: MockProblem = {
  id: "min-window-sub",
  title: "Minimum Window Substring",
  difficulty: "Hard",
  description: "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string \"\".",
  hints: [
    "Concept Hint: This is a contiguous range search problem. Use a Variable-Size Sliding Window with two pointers (L and R).",
    "Visual Hint: Maintain a dynamic frequency character map of the active window and compare it against the required target counts.",
    "Dry-run Hint: Expand R until all required characters are satisfied. Then, shrink L to minimize window size while maintaining the valid criteria."
  ],
  optimalComplexity: { time: "O(s + t)", space: "O(s + t)" },
  defaultCode: `def min_window(s: str, t: str) -> str:
    if not s or not t:
        return ""
    
    # Initialize target map
    target_counts = {}
    for char in t:
        target_counts[char] = target_counts.get(char, 0) + 1
        
    required = len(target_counts)
    formed = 0
    window_counts = {}
    
    # [L, R] boundary pointers
    left, right = 0, 0
    ans = float("inf"), None, None
    
    # Slide the window
    while right < len(s):
        char = s[right]
        window_counts[char] = window_counts.get(char, 0) + 1
        
        # Complete code here
        
    return ""`,
  expectedOutput: "\"BANC\" for input s = \"ADOBECODEBANC\", t = \"ABC\""
};

const Interview: React.FC = () => {
  const { isDark } = useAppTheme();
  const [code, setCode] = useState(INTERVIEW_PROBLEM.defaultCode);
  const [timeLeft, setTimeLeft] = useState(2700); // 45 minutes in seconds
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [currentHintLevel, setCurrentHintLevel] = useState(0);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [verificationReport, setVerificationReport] = useState<boolean>(false);

  // Format time (MM:SS)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartTimer = () => {
    setIsTimerRunning(true);
  };

  const handleTriggerHint = () => {
    if (currentHintLevel < INTERVIEW_PROBLEM.hints.length) {
      setCurrentHintLevel(prev => prev + 1);
    }
  };

  const handleRunCode = () => {
    setFeedbackState('running');
    setTimeout(() => {
      setFeedbackState('completed');
      setVerificationReport(true);
    }, 1500);
  };

  const handleReset = () => {
    setCode(INTERVIEW_PROBLEM.defaultCode);
    setTimeLeft(2700);
    setIsTimerRunning(false);
    setCurrentHintLevel(0);
    setFeedbackState('idle');
    setVerificationReport(false);
  };

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3, height: '100%' }}>
      {/* Upper Panel */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
            💻 Mock Interview Simulator
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            Put your skills to the test under timed conditions with real-time feedback loops.
          </Typography>
        </Box>

        {/* Timer Box */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              px: 2.5,
              py: 1,
              borderRadius: 3,
              background: isDark ? '#1E293B' : '#FFFFFF',
              border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
            }}
          >
            <Timer size={18} style={{ color: timeLeft < 600 ? '#EF4444' : '#3B82F6' }} />
            <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', color: timeLeft < 600 ? '#EF4444' : 'text.primary' }}>
              {formatTime(timeLeft)}
            </Typography>
          </Box>
          {!isTimerRunning && timeLeft > 0 ? (
            <Button variant="contained" color="success" onClick={handleStartTimer} startIcon={<Play size={14} />} sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 700 }}>
              Start Interview
            </Button>
          ) : null}
          <Button variant="outlined" size="small" onClick={handleReset} startIcon={<RefreshCw size={14} />} sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 600, height: 40 }}>
            Reset
          </Button>
        </Box>
      </Box>

      {/* Main Sandbox Grid */}
      <Grid container spacing={3} sx={{ flexGrow: 1, minHeight: 0 }}>
        {/* Left Panel: Problem & Hints */}
        <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`, borderRadius: 4, flex: 1, display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                  {INTERVIEW_PROBLEM.title}
                </Typography>
                <Chip
                  label={INTERVIEW_PROBLEM.difficulty}
                  size="small"
                  sx={{
                    height: 20,
                    fontWeight: 800,
                    fontSize: '0.65rem',
                    backgroundColor: 'rgba(239,68,68,0.12)',
                    color: 'error.main',
                  }}
                />
              </Box>
              <Divider />
              <Typography variant="body2" sx={{ lineHeight: 1.7, color: 'text.secondary', fontFamily: 'Inter, sans-serif', fontSize: '0.925rem', whiteSpace: 'pre-line' }}>
                {INTERVIEW_PROBLEM.description}
              </Typography>
              <Box sx={{ mt: 'auto', pt: 2 }}>
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.disabled', display: 'block', mb: 1 }}>
                  EXPECTED OUTPUT:
                </Typography>
                <Typography variant="body2" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: 'primary.main', background: isDark ? '#0F172A' : '#FFFFFF', p: 1.5, borderRadius: 2, border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
                  {INTERVIEW_PROBLEM.expectedOutput}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Hint Trigger Drawer */}
          <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`, borderRadius: 4 }}>
            <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Lightbulb size={16} style={{ color: '#F59E0B' }} /> Interactive Hint Drawer
                </Typography>
                <Button
                  size="small"
                  onClick={handleTriggerHint}
                  disabled={currentHintLevel >= INTERVIEW_PROBLEM.hints.length}
                  sx={{ textTransform: 'none', fontWeight: 700 }}
                >
                  Reveal Next Hint ({currentHintLevel}/{INTERVIEW_PROBLEM.hints.length})
                </Button>
              </Box>
              <Stack spacing={1.5}>
                {Array.from({ length: currentHintLevel }).map((_, i) => (
                  <Paper
                    key={i}
                    variant="outlined"
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      borderColor: 'rgba(245,158,11,0.3)',
                      background: isDark ? 'rgba(245,158,11,0.06)' : 'rgba(245,158,11,0.02)',
                    }}
                  >
                    <Typography variant="body2" sx={{ fontSize: '0.85rem', lineHeight: 1.5, color: isDark ? '#F59E0B' : '#D97706', fontWeight: 500 }}>
                      {INTERVIEW_PROBLEM.hints[i]}
                    </Typography>
                  </Paper>
                ))}
                {currentHintLevel === 0 && (
                  <Typography variant="caption" sx={{ color: 'text.disabled', fontStyle: 'italic', textAlign: 'center', py: 1 }}>
                    Need a clue? Unlock progressive hints above.
                  </Typography>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Panel: Code Sandbox & Compiler Mockup */}
        <Grid size={{ xs: 12, md: 7 }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Card sx={{ background: '#0F172A', border: '1px solid #1E293B', borderRadius: 4, flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Tab Bar */}
            <Box sx={{ borderBottom: '1px solid #1E293B', px: 3, py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}>
                solution.py
              </Typography>
              <Chip label="Python 3" size="small" sx={{ height: 20, bgcolor: '#1E293B', color: '#94A3B8', fontSize: '0.65rem', fontWeight: 700 }} />
            </Box>

            {/* Monaco Editor Mockup Area */}
            <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 250 }}>
              <TextField
                multiline
                fullWidth
                value={code}
                onChange={e => setCode(e.target.value)}
                rows={14}
                sx={{
                  '& .MuiInputBase-root': {
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '0.85rem',
                    color: '#F8FAFC',
                    lineHeight: 1.6,
                    padding: 2,
                    background: '#090D16',
                    borderRadius: 3,
                    border: '1px solid #1E293B',
                  },
                  '& .MuiOutlinedInput-notchedOutline': { display: 'none' },
                }}
              />
            </Box>

            {/* Controls Bar */}
            <Box sx={{ p: 2.5, borderTop: '1px solid #1E293B', display: 'flex', gap: 2, justifyContent: 'flex-end', background: '#090D16', borderBottomLeftRadius: 16, borderBottomRightRadius: 16 }}>
              {feedbackState === 'idle' ? (
                <Button
                  variant="contained"
                  onClick={handleRunCode}
                  sx={{
                    borderRadius: 3,
                    px: 4.5,
                    py: 1.25,
                    fontWeight: 700,
                    textTransform: 'none',
                    background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                      boxShadow: '0 6px 16px rgba(59,130,246,0.4)',
                    }
                  }}
                >
                  Verify Solution
                </Button>
              ) : feedbackState === 'running' ? (
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>Executing compiler test cases...</Typography>
                  <LinearProgress color="primary" />
                </Box>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, width: '100%' }}>
                  <Alert
                    severity="success"
                    icon={<CheckCircle2 size={20} />}
                    sx={{
                      borderRadius: 3,
                      border: '1px solid rgba(34,197,94,0.3)',
                      backgroundColor: 'rgba(34,197,94,0.06)',
                    }}
                  >
                    <AlertTitle sx={{ fontWeight: 700 }}>✅ Compilation Successful!</AlertTitle>
                    All 12 evaluation test cases passed perfectly in 22ms.
                  </Alert>

                  {/* Big-O Complexity Performance Gauge */}
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 6 }}>
                      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#090D16', borderColor: '#1E293B', textAlign: 'center' }}>
                        <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>TIME COMPLEXITY GAUGE</Typography>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#4ADE80', mt: 0.5, fontFamily: '"JetBrains Mono", monospace' }}>
                          O(N + M)
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 700, fontSize: '0.65rem' }}>OPTIMAL MATCH</Typography>
                      </Paper>
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#090D16', borderColor: '#1E293B', textAlign: 'center' }}>
                        <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>SPACE COMPLEXITY GAUGE</Typography>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#FBBF24', mt: 0.5, fontFamily: '"JetBrains Mono", monospace' }}>
                          O(N + M)
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'warning.main', fontWeight: 700, fontSize: '0.65rem' }}>OPTIMAL MATCH</Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Interview;
