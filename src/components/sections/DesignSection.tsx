"use client";

import React from "react";
import { motion } from "framer-motion";

const Folder = ({ i }: { i: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ 
        duration: 1.2, 
        ease: [0.16, 1, 0.3, 1],
        delay: (7 - i) * 0.08 
      }}
      className="absolute overflow-visible"
      style={{
        zIndex: 20 - i,
        // The image shows folders stacked slightly shifted to the right and down/up?
        // Actually, it looks like each subsequent folder is shifted RIGHT and DOWN.
        top: `${i * 12}px`,
        left: `${i * 12}px`,
      }}
    >
      <svg 
        width="260" 
        height="310" 
        viewBox="0 0 598 712" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
      >
        {/* Shadow/Back Layer */}
        <path 
          d="M12 45.9392V571.569C12 579.076 17.2203 585.575 24.5518 587.193L577.052 709.13C587.038 711.334 596.5 703.733 596.5 693.506V169.555C596.5 162.149 591.416 155.71 584.211 153.992L294.288 84.8528C287.084 83.1347 282 76.6961 282 69.2893V48.2078C282 40.5054 276.512 33.8962 268.941 32.4804L104.723 1.77293C100.138 0.915592 95.407 2.10165 91.7689 5.02059L60.3261 30.2479C56.6333 33.2107 51.818 34.386 47.1755 33.4575L31.1379 30.2499C21.2372 28.2698 12 35.8425 12 45.9392Z" 
          fill="#111111" 
          stroke="black" 
          strokeWidth="3"
        />
        {/* Main Folder Face */}
        <path 
          d="M1.5 45.9392V571.569C1.5 579.076 6.72032 585.575 14.0518 587.193L566.552 709.13C576.538 711.334 586 703.733 586 693.506V169.555C586 162.149 580.916 155.71 573.711 153.992L283.788 84.8528C276.584 83.1347 271.5 76.6961 271.5 69.2893V48.2078C271.5 40.5054 266.012 33.8962 258.441 32.4804L94.2226 1.77293C89.6377 0.915592 84.907 2.10165 81.2689 5.02059L49.8261 30.2479C46.1333 33.2107 41.318 34.386 36.6755 33.4575L20.6379 30.2499C10.7372 28.2698 1.5 35.8425 1.5 45.9392Z" 
          fill="white" 
          stroke="black" 
          strokeWidth="3"
        />
      </svg>
    </motion.div>
  );
};

const DesignSection = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-12 overflow-visible">
      {/* Container for Label and Stack */}
      <div className="relative w-full max-w-[500px] flex items-center justify-between">
        
        {/* Project Label Box (Left) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative z-30 bg-white p-4 rounded-xl border border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -rotate-3"
        >
          <p className="text-[11px] font-black leading-[1.2] uppercase tracking-tighter">
            Women<br/>in<br/><u>Muya</u>
          </p>
        </motion.div>

        {/* Folder Stack (Right) */}
        <div className="relative w-[300px] h-[340px] flex-shrink-0 -mr-8">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Folder key={i} i={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DesignSection;
