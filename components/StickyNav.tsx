import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, Hexagon, Activity } from 'lucide-react';
import { NAV_ITEMS, PageView } from '../types';

interface StickyNavProps {
  currentPage: PageView;
  setPage: (page: PageView) => void;
}

export const StickyNav: React.FC<StickyNavProps> = ({ currentPage, setPage }) => {
  const [isHidden, setIsHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [lastY, setLastY] = useState(0);

  // Scroll detection logic
  useMotionValueEvent(scrollY, "change", (latest) => {
    const diff = latest - lastY;
    if (Math.abs(diff) > 20) { // Threshold
      if (diff > 0 && latest > 100 && !isMenuOpen) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      setLastY(latest);
    }
  });

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = (page: PageView) => {
    setPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.05, staggerDirection: -1 }
    }
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    show: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 50, damping: 20 } },
    exit: { x: -50, opacity: 0 }
  };

  return (
    <>
      {/* Sticky Bar */}
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: -100 },
        }}
        animate={isHidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center mix-blend-difference text-concrete pointer-events-none"
      >
        <div className="flex items-center gap-4 pointer-events-auto cursor-pointer" onClick={() => handleNavClick('home')}>
          <Hexagon className="w-8 h-8 fill-concrete stroke-none" />
          <span className="font-display uppercase text-xl tracking-tighter hidden sm:block">PRIMAC RELIABILITY</span>
          <span className="font-display uppercase text-xl tracking-tighter sm:hidden">PRIMAC</span>
        </div>

        <button 
          onClick={toggleMenu}
          className="pointer-events-auto flex items-center gap-2 group"
        >
          <span className="font-mono text-sm uppercase hidden sm:block group-hover:line-through decoration-2">
            {isMenuOpen ? "Close System" : "Menu"}
          </span>
          <div className="bg-concrete text-oil p-2 hover:bg-safety transition-colors duration-0 border-2 border-transparent hover:border-concrete">
             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </button>
      </motion.nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 40, damping: 15, mass: 1.2 }}
            className="fixed inset-0 z-30 bg-brass grid grid-cols-1 lg:grid-cols-2"
          >
            {/* Left Content (Nav Items) */}
            <div className="flex flex-col justify-center px-6 lg:px-24 h-full relative border-r-0 lg:border-r-4 border-oil">
                {/* Background Grid Lines */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" 
                     style={{ backgroundImage: 'linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                </div>

                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="relative z-10 flex flex-col gap-8"
                >
                  <div className="font-mono text-oil/60 mb-8 border-b-2 border-oil/20 pb-4 inline-block w-full">
                    // NAVIGATION_PROTOCOL_V2.0
                  </div>

                  {NAV_ITEMS.map((item, idx) => (
                    <motion.div 
                      key={item.id} 
                      variants={itemVariants}
                      className="group cursor-pointer"
                      onClick={() => handleNavClick(item.id as PageView)}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-sm text-oil/50">0{idx + 1}</span>
                        <h2 className="font-display text-5xl md:text-7xl uppercase text-oil group-hover:text-concrete transition-colors duration-100 group-hover:translate-x-4 transition-transform ease-out">
                          {item.label}
                        </h2>
                      </div>
                      <p className="font-mono text-oil pl-10 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>

                <div className="absolute bottom-8 left-6 lg:left-24 font-mono text-xs text-oil/60">
                  EST. 2024 // ROUGHNECK RENAISSANCE PROJECT
                </div>
            </div>

            {/* Right Content (Imagery) - Hidden on mobile, visible on desktop */}
            <div className="hidden lg:flex relative bg-oil items-center justify-center overflow-hidden">
               <motion.div
                 initial={{ opacity: 0, scale: 1.1 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0 }}
                 transition={{ duration: 0.8 }}
                 className="absolute inset-0"
               >
                 <img 
                    src="https://picsum.photos/seed/industrial_machine/1200/1200" 
                    alt="Industrial Texture" 
                    className="w-full h-full object-cover grayscale contrast-125 opacity-40 mix-blend-overlay"
                 />
                 <div className="absolute inset-0 bg-safety mix-blend-color opacity-20"></div>
               </motion.div>
               
               <div className="relative z-10 text-concrete text-center p-12 border-2 border-concrete/20 backdrop-blur-sm bg-oil/50 max-w-md">
                 <Activity size={64} className="mx-auto mb-6 text-safety" />
                 <h3 className="font-display text-3xl uppercase mb-4">Culture Eat Strategy</h3>
                 <p className="font-mono text-sm">
                   We do not bring order to your chaos. We thrive in it. We are the sensor wire you wiggle. We are the 2X peak you ignore.
                 </p>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};