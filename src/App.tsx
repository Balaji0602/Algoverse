import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from './components/layout/AppLayout';
import { useAppStore } from './store/appStore';

// Pages
import Dashboard from './pages/Dashboard';
import Patterns from './pages/Patterns';
import PatternDetail from './pages/PatternDetail';
import Problems from './pages/Problems';
import ProblemDetail from './pages/ProblemDetail';
import Roadmap from './pages/Roadmap';
import Achievements from './pages/Achievements';
import Bookmarks from './pages/Bookmarks';
import Settings from './pages/Settings';
import Trainer from './pages/Trainer';
import Interview from './pages/Interview';

const App: React.FC = () => {
  const { currentPage } = useAppStore();

  const renderPage = () => {
    // Pattern detail pages: "pattern-sliding-window" etc.
    if (currentPage.startsWith('pattern-')) {
      const patternId = currentPage.replace('pattern-', '');
      return <PatternDetail patternId={patternId} />;
    }

    // Problem detail pages: "problem-max-sum-subarray-k" etc.
    if (currentPage.startsWith('problem-')) {
      const problemId = currentPage.replace('problem-', '');
      return <ProblemDetail problemId={problemId} />;
    }

    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'patterns': return <Patterns />;
      case 'problems': return <Problems />;
      case 'roadmap': return <Roadmap />;
      case 'trainer': return <Trainer />;
      case 'interview': return <Interview />;
      case 'achievements': return <Achievements />;
      case 'bookmarks': return <Bookmarks />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <AppLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="h-full"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </AppLayout>
  );
};

export default App;
