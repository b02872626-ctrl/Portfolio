"use client";

import React from "react";
import { motion } from "framer-motion";
import { Music2 } from "lucide-react";

interface TopWidgetProps {
  data: {
    title: string;
    status: string;
  };
}

const TopWidget: React.FC<TopWidgetProps> = ({ data }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-black h-8 px-4 rounded-full flex items-center gap-2 group cursor-default shadow-sm"
    >
      <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
        <div className="w-1.5 h-1.5 rounded-full bg-black" />
      </div>
      <span className="text-[10px] text-white font-medium tracking-wide">
        {data.title}
      </span>
      <Music2 size={10} className="text-white/40" />
    </motion.div>
  );
};

export default TopWidget;
