"use client";

import React from "react";
import { motion } from "framer-motion";

interface IdentityBlockProps {
  name: string;
  role: string;
}

const IdentityBlock: React.FC<IdentityBlockProps> = ({ name, role }) => {
  return (
    <div className="flex flex-col gap-0.5 items-start">
      <motion.h1 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: "circOut" }}
        className="text-[14px] font-bold tracking-tight"
      >
        {name}
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "circOut" }}
        className="text-[11px] text-muted font-medium"
      >
        {role}
      </motion.p>
    </div>
  );
};

export default IdentityBlock;
