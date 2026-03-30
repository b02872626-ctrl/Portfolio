"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import DesignSection from "./sections/DesignSection";

interface ContentStageProps {
  activeSection: string;
  data: any;
}

const ContentStage: React.FC<ContentStageProps> = ({ activeSection, data }) => {
  return (
    <div className="w-full aspect-square bg-stage rounded-[48px] overflow-hidden relative flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4, ease: "circOut" }}
          className="w-full h-full flex items-center justify-center p-12"
        >
          {activeSection === "design" && <DesignSection />}
          {activeSection !== "design" && (
            <div className="text-[10px] text-black/20 uppercase tracking-[0.2em]">
              Section: {activeSection}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ContentStage;
