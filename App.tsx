import React, { useState } from 'react';
import { StickyNav } from './components/StickyNav';
import { Hero } from './components/Hero';
import { Methodology } from './components/Methodology';
import { Contact } from './components/Contact';
import { PageView } from './types';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');

  return (
    <div className="antialiased selection:bg-safety selection:text-white">
      <StickyNav currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="relative">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
            </motion.div>
          )}

          {currentPage === 'methodology' && (
             <motion.div
             key="methodology"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             transition={{ duration: 0.5 }}
           >
              <Methodology />
            </motion.div>
          )}

          {currentPage === 'contact' && (
             <motion.div
             key="contact"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             transition={{ duration: 0.5 }}
           >
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;