import React from 'react';
import SlidingWindowVisualizer from './SlidingWindowVisualizer';
import TwoPointersVisualizer from './TwoPointersVisualizer';
import PrefixSumVisualizer from './PrefixSumVisualizer';
import HashMapVisualizer from './HashMapVisualizer';
import GenericVisualEngine from './GenericVisualEngine';

interface UniversalVisualizerProps {
  patternId: string;
}

const UniversalVisualizer: React.FC<UniversalVisualizerProps> = ({ patternId }) => {
  switch (patternId) {
    case 'sliding-window':
      return <SlidingWindowVisualizer />;
    case 'two-pointers':
      return <TwoPointersVisualizer />;
    case 'prefix-sum':
      return <PrefixSumVisualizer />;
    case 'hashmap':
    case 'frequency-counting':
      return <HashMapVisualizer />;
    default:
      // Falls back to the highly dynamic adaptive structural simulator
      return <GenericVisualEngine patternId={patternId} />;
  }
};

export default UniversalVisualizer;
