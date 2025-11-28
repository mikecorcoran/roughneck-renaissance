import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);

  return (
    <section className="min-h-screen bg-concrete relative overflow-hidden flex flex-col pt-32 pb-12">
      {/* Background Abstract Elements (Metaphor for Debris) */}
      <motion.div style={{ y: y1 }} className="absolute top-20 right-10 w-64 h-64 bg-oil opacity-5 rotate-12 pointer-events-none z-0" />
      <motion.div style={{ y: y2 }} className="absolute bottom-40 left-20 w-96 h-96 bg-oil opacity-5 -rotate-6 pointer-events-none z-0" />
      
      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col justify-center">
        <div className="border-l-4 border-safety pl-6 md:pl-12 mb-12">
           <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-display text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.85] tracking-tighter text-oil mb-6"
           >
             We Listen<br/>
             To Machines.
           </motion.h1>
           <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl uppercase leading-none text-safety"
           >
             Mostly Because<br/> They Scream.
           </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-2xl ml-auto md:mr-12 bg-oil text-concrete p-8 border-2 border-oil shadow-[8px_8px_0px_0px_rgba(255,69,0,1)]"
        >
          <p className="font-mono text-lg mb-4">
            // VIBRATION ANALYSIS. CONDITION MONITORING. ZERO BUZZWORDS.
          </p>
          <p className="font-mono text-sm opacity-80 leading-relaxed">
            You hate consultants. We get it. You have a shelf full of binders you never read. 
            We aren't here to write you a binder. We're here to kill the vibration in Pump 4.
            <br/><br/>
            This is not a website redesign; it is a declaration of industrial tribalism.
          </p>
        </motion.div>
      </div>

      {/* Visual Metaphor: Newtonian Zen (Abstract Representation) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-1 pointer-events-none opacity-20 mix-blend-multiply">
        <motion.div 
            style={{ rotate }}
            className="w-[40rem] h-[40rem] border-[20px] border-oil rounded-full border-dashed"
        />
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-6 flex items-center gap-4"
      >
        <div className="h-16 w-[2px] bg-oil"></div>
        <span className="font-mono text-xs text-oil rotate-90 origin-left">SCROLL FOR TRUTH</span>
      </motion.div>
    </section>
  );
};