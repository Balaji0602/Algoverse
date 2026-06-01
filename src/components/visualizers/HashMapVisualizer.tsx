import React, { useState, useCallback } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Stack, Paper, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { useAnimationStore } from '../../store/animationStore';
import AnimationControls from './controls/AnimationControls';
import CodeVisualizer from './CodeVisualizer';
import type { SlidingWindowStep, Language } from '../../types';
import { Shuffle } from 'lucide-react';
import { useAppTheme } from '../../theme';

const DEFAULT_ARRAY = [5, 12, 8, 22, 17];
const BUCKET_SIZE = 5;

export const HASH_MAP_CODE = {
  python: {
    code: `class HashTable:
    def __init__(self, size):
        self.size = size
        self.table = [[] for _ in range(size)]

    def insert(self, key):
        hash_idx = key % self.size
        # Chaining to resolve collisions
        self.table[hash_idx].append(key)`,
    lineMap: {}
  },
  javascript: {
    code: `class HashTable {
  constructor(size) {
    this.size = size;
    this.table = Array.from({length: size}, () => []);
  }
  insert(key) {
    const hashIdx = key % this.size;
    this.table[hashIdx].push(key);
  }
}`,
    lineMap: {}
  },
  java: {
    code: `public class HashTable {
    private List<Integer>[] table;
    public HashTable(int size) {
        table = new ArrayList[size];
        for (int i=0; i<size; i++) table[i] = new ArrayList<>();
    }
    public void insert(int key) {
        int hashIdx = key % table.length;
        table[hashIdx].add(key);
    }
}`,
    lineMap: {}
  },
  cpp: {
    code: `class HashTable {
    vector<list<int>> table;
public:
    HashTable(int size) { table.resize(size); }
    void insert(int key) {
        int hashIdx = key % table.size();
        table[hashIdx].push_back(key);
    }
};`,
    lineMap: {}
  }
};

export function generateHashMapSteps(arr: number[], size: number): SlidingWindowStep[] {
  const steps: SlidingWindowStep[] = [];
  const tableState: number[][] = Array.from({ length: size }, () => []);
  let stepIdx = 0;

  const makeStep = (
    desc: string,
    key: number,
    hashIdx: number,
    op: SlidingWindowStep['operation'],
    lines: number[],
    extra = {}
  ): SlidingWindowStep => ({
    step: stepIdx++,
    description: desc,
    windowStart: key,
    windowEnd: hashIdx,
    windowSum: 0,
    maxSum: 0,
    operation: op,
    highlightedCodeLines: {
      python: lines,
      javascript: lines,
      java: lines,
      cpp: lines,
    },
    variables: {
      window_sum: key,
      max_sum: hashIdx,
      left: 0,
      right: 0,
      tableStateJSON: JSON.stringify(tableState),
      ...extra
    } as any,
  });

  // Step 0: Initial state
  steps.push(makeStep("Initialize empty Hash Table bucket slots.", -1, -1, 'init', [4]));

  for (let i = 0; i < arr.length; i++) {
    const key = arr[i];
    const hashIdx = key % size;
    const isCollision = tableState[hashIdx].length > 0;

    // Hash computation step
    steps.push(makeStep(
      `Evaluate hash for key ${key}: ${key} % ${size} = ${hashIdx}. Mapped bucket slot is index ${hashIdx}.`,
      key, hashIdx, 'highlight', [7], { activeKeyIdx: i, collision: isCollision }
    ));

    // Insertion step
    tableState[hashIdx] = [...tableState[hashIdx], key];
    steps.push(makeStep(
      isCollision
        ? `💥 Collision detected at bucket slot ${hashIdx}! Appending key ${key} into collision chain.`
        : `Inserting key ${key} into empty bucket slot ${hashIdx}.`,
      key, hashIdx, 'add', [9], { activeKeyIdx: i, inserted: true }
    ));
  }

  // Final step
  steps.push(makeStep("✅ All elements successfully mapped into the Hash Table.", -1, -1, 'final', []));

  return steps;
}

const HashMapVisualizer: React.FC = () => {
  const [arr, setArr] = useState<number[]>(DEFAULT_ARRAY);
  const [language, setLanguage] = useState<Language>('python');
  const { isDark } = useAppTheme();

  const { setSteps, steps, currentStep, reset } = useAnimationStore();

  const reinitialize = useCallback((newArr: number[]) => {
    reset();
    setArr(newArr);
    const newSteps = generateHashMapSteps(newArr, BUCKET_SIZE);
    setSteps(newSteps);
  }, [reset, setSteps]);

  React.useEffect(() => {
    reinitialize(arr);
  }, []);

  const handleRandom = () => {
    const newArr = Array.from({ length: 5 }, () => Math.floor(Math.random() * 40) + 1);
    reinitialize(newArr);
  };

  const currentStepData = steps[currentStep] || null;
  const activeKeyVal = (currentStepData?.variables as any)?.window_sum ?? -1;
  const activeHashIdx = (currentStepData?.variables as any)?.max_sum ?? -1;
  const activeKeyIdx = (currentStepData?.variables as any)?.activeKeyIdx ?? -1;
  const collisionAlert = (currentStepData?.variables as any)?.collision ?? false;

  // Retrieve hashed table layout for active step
  const activeTableJSON = (currentStepData?.variables as any)?.tableStateJSON;
  const currentTableState: number[][] = activeTableJSON ? JSON.parse(activeTableJSON) : Array.from({ length: BUCKET_SIZE }, () => []);

  return (
    <Stack spacing={3}>
      <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
              🎮 HashMap Hashing Controls
            </Typography>
            <Button
              onClick={handleRandom}
              variant="outlined"
              size="small"
              sx={{ borderRadius: 2, fontSize: '0.75rem', fontWeight: 600 }}
            >
              Random Keys
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Visualizer split view */}
      <Grid container spacing={3}>
        {/* Keys Input strip */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
            <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                INPUT KEYS QUEUE
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                {arr.map((val, idx) => {
                  const isActive = idx === activeKeyIdx;
                  return (
                    <Box
                      key={idx}
                      component={motion.div}
                      animate={{
                        scale: isActive ? 1.08 : 1,
                        borderColor: isActive ? '#3B82F6' : isDark ? '#334155' : '#E2E8F0',
                        backgroundColor: isActive ? 'rgba(59,130,246,0.12)' : isDark ? '#111A2E' : '#FFFFFF',
                      }}
                      sx={{
                        width: 48,
                        height: 48,
                        border: '2px solid',
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontFamily: '"JetBrains Mono", monospace',
                      }}
                    >
                      {val}
                    </Box>
                  );
                })}
              </Box>

              {activeKeyVal !== -1 && (
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: isDark ? '#111A2E' : '#FFFFFF' }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.disabled' }}>
                    HASHING ALGORITHM
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 700, mt: 0.5, fontFamily: '"JetBrains Mono", monospace' }}>
                    hash({activeKeyVal}) = {activeKeyVal} % {BUCKET_SIZE} = <span style={{ color: '#3B82F6' }}>{activeHashIdx}</span>
                  </Typography>
                  {collisionAlert && (
                    <Typography variant="caption" sx={{ color: 'error.main', display: 'block', mt: 1, fontWeight: 700 }}>
                      💥 COLLISION DETECTED!
                    </Typography>
                  )}
                </Paper>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Bucket slots array and collision lists */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ background: isDark ? '#1E293B' : '#F8FAFC', border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}` }}>
            <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                HASH TABLE BUCKETS (SIZE: {BUCKET_SIZE})
              </Typography>
              <Stack spacing={2}>
                {currentTableState.map((bucket, idx) => {
                  const isActiveSlot = idx === activeHashIdx;
                  return (
                    <Box
                      key={idx}
                      component={motion.div}
                      animate={{
                        borderColor: isActiveSlot ? '#8B5CF6' : isDark ? '#334155' : '#E2E8F0',
                        backgroundColor: isActiveSlot ? 'rgba(139,92,246,0.04)' : 'transparent',
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        p: 1.5,
                        borderRadius: 3,
                        border: '1.5px solid',
                      }}
                    >
                      {/* Slot index label */}
                      <Chip
                        label={`slot ${idx}`}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.65rem',
                          bgcolor: isActiveSlot ? '#8B5CF6' : isDark ? '#111A2E' : '#E2E8F0',
                          color: isActiveSlot ? 'white' : 'text.secondary',
                        }}
                      />

                      {/* Chaining blocks */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {bucket.map((val, bIdx) => (
                          <React.Fragment key={bIdx}>
                            {bIdx > 0 && <Typography sx={{ color: 'text.disabled', mx: 0.5 }}>→</Typography>}
                            <Box
                              component={motion.div}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: 1.5,
                                border: '1px solid',
                                borderColor: isDark ? '#475569' : '#CBD5E1',
                                bgcolor: isDark ? '#1E293B' : '#FFFFFF',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 700,
                                fontSize: '0.9rem',
                                fontFamily: '"JetBrains Mono", monospace',
                              }}
                            >
                              {val}
                            </Box>
                          </React.Fragment>
                        ))}
                        {bucket.length === 0 && (
                          <Typography variant="caption" sx={{ color: 'text.disabled', fontStyle: 'italic' }}>
                            [empty]
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  );
                })}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <AnimationControls />

      <CodeVisualizer
        language={language}
        onLanguageChange={setLanguage}
        step={currentStepData}
      />
    </Stack>
  );
};

export default HashMapVisualizer;
