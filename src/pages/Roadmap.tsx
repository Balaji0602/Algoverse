import React from 'react';
import ReactFlow, {
  Background, Controls, MiniMap,
  useNodesState, useEdgesState,
  Position, MarkerType,
} from 'reactflow';
import type { Node, Edge } from 'reactflow';
import { Box, Typography } from '@mui/material';
import 'reactflow/dist/style.css';
import { useAppStore } from '../store/appStore';
import { useAppTheme } from '../theme';

const TIERS = {
  beginner: { color: '#22C55E', bg: 'rgba(34,197,94,0.15)', border: 'rgba(34,197,94,0.4)', label: '🌱 Beginner' },
  intermediate: { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.4)', label: '⚡ Intermediate' },
  advanced: { color: '#EF4444', bg: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.4)', label: '🔥 Advanced' },
};

const roadmapData: {
  id: string; label: string; patternId: string;
  tier: 'beginner' | 'intermediate' | 'advanced';
  position: { x: number; y: number };
}[] = [
  // Beginner
  { id: 'arrays', label: '📦 Arrays', patternId: 'recursion', tier: 'beginner', position: { x: 80, y: 80 } },
  { id: 'strings', label: '🔤 Strings', patternId: 'bit-manipulation', tier: 'beginner', position: { x: 260, y: 80 } },
  { id: 'hashing', label: '#️⃣ Hashing', patternId: 'union-find', tier: 'beginner', position: { x: 440, y: 80 } },
  { id: 'sliding-window', label: '🪟 Sliding Window', patternId: 'sliding-window', tier: 'beginner', position: { x: 80, y: 200 } },
  { id: 'two-pointers', label: '👆 Two Pointers', patternId: 'two-pointers', tier: 'beginner', position: { x: 270, y: 200 } },

  // Intermediate
  { id: 'binary-search', label: '🔍 Binary Search', patternId: 'binary-search', tier: 'intermediate', position: { x: 80, y: 360 } },
  { id: 'stack', label: '📚 Stack', patternId: 'stack', tier: 'intermediate', position: { x: 260, y: 360 } },
  { id: 'queue', label: '📬 Queue', patternId: 'queue', tier: 'intermediate', position: { x: 440, y: 360 } },
  { id: 'trees', label: '🌲 Trees', patternId: 'tree-traversal', tier: 'intermediate', position: { x: 170, y: 480 } },
  { id: 'heap', label: '📊 Heap', patternId: 'heap', tier: 'intermediate', position: { x: 360, y: 480 } },

  // Advanced
  { id: 'graphs', label: '🕸️ Graphs', patternId: 'graph-traversal', tier: 'advanced', position: { x: 80, y: 640 } },
  { id: 'dp', label: '💎 Dynamic Programming', patternId: 'dynamic-programming', tier: 'advanced', position: { x: 280, y: 640 } },
  { id: 'backtracking', label: '🌳 Backtracking', patternId: 'backtracking', tier: 'advanced', position: { x: 80, y: 760 } },
  { id: 'trie', label: '🔤 Trie', patternId: 'trie', tier: 'advanced', position: { x: 260, y: 760 } },
  { id: 'segment-tree', label: '🌐 Segment Tree', patternId: 'segment-tree', tier: 'advanced', position: { x: 440, y: 760 } },
];

const edges: Edge[] = [
  { id: 'e1', source: 'arrays', target: 'sliding-window', animated: false },
  { id: 'e2', source: 'arrays', target: 'two-pointers', animated: false },
  { id: 'e3', source: 'strings', target: 'sliding-window', animated: false },
  { id: 'e4', source: 'hashing', target: 'sliding-window', animated: false },
  { id: 'e5', source: 'sliding-window', target: 'binary-search', animated: false },
  { id: 'e6', source: 'two-pointers', target: 'binary-search', animated: false },
  { id: 'e7', source: 'two-pointers', target: 'stack', animated: false },
  { id: 'e8', source: 'stack', target: 'queue', animated: false },
  { id: 'e9', source: 'stack', target: 'trees', animated: false },
  { id: 'e10', source: 'queue', target: 'trees', animated: false },
  { id: 'e11', source: 'trees', target: 'heap', animated: false },
  { id: 'e12', source: 'trees', target: 'graphs', animated: false },
  { id: 'e13', source: 'binary-search', target: 'dp', animated: false },
  { id: 'e14', source: 'graphs', target: 'dp', animated: false },
  { id: 'e15', source: 'graphs', target: 'backtracking', animated: false },
  { id: 'e16', source: 'trees', target: 'trie', animated: false },
  { id: 'e17', source: 'trees', target: 'segment-tree', animated: false },
];

const Roadmap: React.FC = () => {
  const { setCurrentPage, userProgress } = useAppStore();
  const { isDark } = useAppTheme();

  const initialNodes: Node[] = roadmapData.map(node => {
    const tier = TIERS[node.tier];
    const isVisited = !!userProgress[node.patternId]?.visitedPattern;

    return {
      id: node.id,
      position: node.position,
      data: {
        label: (
          <Box
            onClick={() => setCurrentPage(`pattern-${node.patternId}`)}
            sx={{
              px: 2.5,
              py: 1.25,
              borderRadius: '12px',
              textAlign: 'center',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.8125rem',
              minWidth: 130,
              backgroundColor: isVisited ? tier.bg : 'background.paper',
              border: '1.5px solid',
              borderColor: isVisited ? tier.color : 'divider',
              color: isVisited ? tier.color : 'text.disabled',
              boxShadow: isVisited ? `0 0 12px ${tier.bg}` : 'none',
              transition: 'all 200ms ease',
              '&:hover': {
                borderColor: tier.color,
                color: isVisited ? tier.color : 'text.primary',
                boxShadow: `0 0 16px ${tier.bg}`,
              },
            }}
          >
            {node.label}
            {isVisited && (
              <Typography variant="caption" sx={{ display: 'block', fontSize: '10px', mt: 0.5, opacity: 0.8 }}>
                ✓ Visited
              </Typography>
            )}
          </Box>
        ),
      },
      type: 'default',
      style: { background: 'transparent', border: 'none', padding: 0 },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    };
  });

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edgesState, , onEdgesChange] = useEdgesState(
    edges.map(e => ({
      ...e,
      style: { stroke: isDark ? '#334155' : '#CBD5E1', strokeWidth: 1.5 },
      markerEnd: { type: MarkerType.ArrowClosed, color: isDark ? '#334155' : '#CBD5E1' },
    }))
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <Box sx={{ p: 3, pb: 0, flexShrink: 0 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontFamily: 'var(--font-heading)',
            color: 'text.primary',
          }}
        >
          Learning Roadmap
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
          Follow the path from beginner to advanced. Click any node to start learning.
        </Typography>
      </Box>

      {/* Legend */}
      <Box sx={{ display: 'flex', gap: 2.5, px: 3, mb: 2 }}>
        {Object.entries(TIERS).map(([key, tier]) => (
          <Box key={key} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', background: tier.color }} />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              {tier.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* React Flow Container */}
      <Box
        sx={{
          flexGrow: 1,
          m: 3,
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edgesState}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          attributionPosition="bottom-left"
          style={{ background: isDark ? '#0F172A' : '#F8FAFC' }}
        >
          <Background color={isDark ? 'rgba(59,130,246,0.05)' : 'rgba(59,130,246,0.02)'} gap={32} />
          <Controls
            style={{
              background: isDark ? '#1E293B' : '#FFFFFF',
              border: `1px solid ${isDark ? '#334155' : '#CBD5E1'}`,
              color: isDark ? '#F8FAFC' : '#0F172A',
            }}
          />
          <MiniMap
            style={{
              background: isDark ? '#1E293B' : '#FFFFFF',
              border: `1px solid ${isDark ? '#334155' : '#CBD5E1'}`,
            }}
            nodeColor={node => {
              const data = roadmapData.find(d => d.id === node.id);
              return data ? TIERS[data.tier].color + '80' : isDark ? '#334155' : '#CBD5E1';
            }}
          />
        </ReactFlow>
      </Box>
    </Box>
  );
};

export default Roadmap;
