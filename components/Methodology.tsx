import React from 'react';
import { motion } from 'framer-motion';
import { Crosshair, Zap, Anchor } from 'lucide-react';

export const Methodology: React.FC = () => {
  const cards = [
    {
      icon: <Crosshair className="w-8 h-8" />,
      title: "Ghost Hunting",
      subtitle: "Ghost hunting is expensive.",
      desc: "Chasing false positives? The 3 AM alarm that turns out to be a loose sensor bracket? We filter the noise. We distinguish between a dying bearing and a cavitating pump."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "The 1X vs 2X",
      subtitle: "It's always misalignment.",
      desc: "If your consultant thinks a 2X peak is 'just a harmonic,' fire them. We prove it before you strip the coupling. We don't guess. We measure."
    },
    {
      icon: <Anchor className="w-8 h-8" />,
      title: "Sensor Cable Reality",
      subtitle: "We wiggle the cable.",
      desc: "Step 1: We wiggle the cable. Because 30% of your 'critical failures' are just a bad BNC connector that costs $2. We check the $2 part before we bill you for the $20k part."
    }
  ];

  return (
    <section className="min-h-screen bg-oil text-concrete py-24 relative overflow-hidden">
      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#ECEBE4 1px, transparent 1px), linear-gradient(90deg, #ECEBE4 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="font-mono text-safety text-sm mb-2 block"> // METHODOLOGY: ORCHESTRATED FLUID</span>
          <h2 className="font-display text-5xl md:text-7xl uppercase leading-none mb-6">
            We don't guess.<br/>We measure.
          </h2>
          <div className="h-2 w-32 bg-safety"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group border-2 border-concrete/20 bg-oil p-8 hover:border-safety transition-colors duration-300 relative"
            >
              <div className="absolute top-0 right-0 p-4 font-mono text-xs text-concrete/30">
                0{idx + 1}
              </div>
              <div className="text-safety mb-6 group-hover:scale-110 transition-transform duration-300 origin-left">
                {card.icon}
              </div>
              <h3 className="font-display text-2xl uppercase mb-2">{card.title}</h3>
              <p className="font-mono text-sm text-safety mb-4 uppercase tracking-widest">{card.subtitle}</p>
              <p className="font-mono text-concrete/80 text-sm leading-relaxed">
                {card.desc}
              </p>
              
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-safety group-hover:w-full transition-all duration-300 ease-out"></div>
            </motion.div>
          ))}
        </div>

        {/* Big visual break */}
        <div className="mt-32 border-t border-b border-concrete/20 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <h4 className="font-display text-4xl text-concrete/20 uppercase">40,000+</h4>
                <p className="font-mono text-sm text-safety">ASSETS ANALYZED</p>
            </div>
            <div className="text-center md:text-left">
                <h4 className="font-display text-4xl text-concrete/20 uppercase">$50M+</h4>
                <p className="font-mono text-sm text-safety">DOWNTIME SAVED</p>
            </div>
            <div className="text-center md:text-left">
                <h4 className="font-display text-4xl text-concrete/20 uppercase">Infinite</h4>
                <p className="font-mono text-sm text-safety">BAD COFFEE CONSUMED</p>
            </div>
        </div>
      </div>
    </section>
  );
};