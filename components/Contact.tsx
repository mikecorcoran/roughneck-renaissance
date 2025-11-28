import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Contact: React.FC = () => {
  const [isArmed, setIsArmed] = useState(false);

  return (
    <section className="min-h-screen bg-concrete text-oil flex flex-col justify-center items-center py-24 relative">
       {/* Background "Stack" Metaphor */}
       <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <h1 className="font-display text-[20vw] leading-none text-center">
            STOP<br/>GUESSING
          </h1>
       </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <div className="mb-16">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-6">
            We Speak Turbine.
          </h2>
          <p className="font-mono text-lg md:text-xl max-w-2xl mx-auto">
            Your gearbox is bleeding money. Let's stop the bleeding. 
            We assume you want to know <em>before</em> the bearing seizes.
          </p>
        </div>

        {/* The Heavy Switch Interaction */}
        <div className="flex flex-col items-center gap-8">
          <div className="relative">
            <div className="font-mono text-xs mb-2 text-oil/50 uppercase tracking-widest">System Arming</div>
            <button 
              onClick={() => setIsArmed(!isArmed)}
              className="w-32 h-64 bg-oil rounded-lg relative border-4 border-oil shadow-xl transition-transform active:scale-95"
            >
              <div className="absolute inset-0 bg-[#2a2a2a] rounded-md"></div>
              
              {/* The Toggle Lever */}
              <motion.div 
                animate={{ 
                  y: isArmed ? 100 : 0,
                  backgroundColor: isArmed ? '#FF4500' : '#888'
                }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="absolute top-4 left-4 right-4 h-32 bg-concrete border-2 border-b-8 border-r-8 border-black/20 rounded-sm z-10 flex items-center justify-center"
              >
                 <div className="w-16 h-2 bg-oil/10 rounded-full"></div>
              </motion.div>

              {/* Status Light */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                 <motion.div 
                    animate={{ backgroundColor: isArmed ? '#FF4500' : '#333' }}
                    className="w-4 h-4 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]" 
                 />
                 <span className="font-mono text-[10px] text-concrete/50 mt-1 block">
                    {isArmed ? 'ARMED' : 'SAFE'}
                 </span>
              </div>
            </button>
          </div>

          <AnimatePresence>
            {isArmed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden w-full max-w-md"
              >
                <form className="bg-oil p-8 border-2 border-safety flex flex-col gap-4 mt-8 shadow-[10px_10px_0px_0px_#ECEBE4]">
                  <div className="font-mono text-safety text-center mb-4 border-b border-safety/20 pb-2">
                    // PRIORITY CHANNEL OPEN
                  </div>
                  <input 
                    type="text" 
                    placeholder="NAME / RANK" 
                    className="bg-concrete/10 border-b-2 border-concrete text-concrete p-3 font-mono placeholder-concrete/50 focus:outline-none focus:border-safety transition-colors"
                  />
                  <input 
                    type="email" 
                    placeholder="COMMS FREQUENCY (EMAIL)" 
                    className="bg-concrete/10 border-b-2 border-concrete text-concrete p-3 font-mono placeholder-concrete/50 focus:outline-none focus:border-safety transition-colors"
                  />
                  <textarea 
                    rows={4}
                    placeholder="REPORT ANOMALY..." 
                    className="bg-concrete/10 border-b-2 border-concrete text-concrete p-3 font-mono placeholder-concrete/50 focus:outline-none focus:border-safety transition-colors resize-none"
                  />
                  <button type="button" className="bg-safety text-oil font-display uppercase text-xl py-4 mt-4 hover:bg-concrete transition-colors">
                    Deploy Asset
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
          
          {!isArmed && (
             <p className="font-mono text-xs text-oil/60 animate-pulse">
               &lt; FLIP SWITCH TO INITIATE CONTACT &gt;
             </p>
          )}
        </div>
      </div>
      
      <footer className="absolute bottom-0 w-full bg-oil text-concrete/40 py-6 px-6 flex justify-between items-end font-mono text-xs">
        <div>
          &copy; 2025 PRIMAC RELIABILITY.<br/>
          WEST TEXAS OIL PATCH.
        </div>
        <div className="text-right">
          NO CLEAN WHITESPACE.<br/>
          NO STOCK PHOTOS.
        </div>
      </footer>
    </section>
  );
};