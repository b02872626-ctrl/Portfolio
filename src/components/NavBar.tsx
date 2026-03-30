"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

interface NavBarProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
}

const NavBar: React.FC<NavBarProps> = ({ activeSection, onSectionChange }) => {
  const leftSections = portfolioData.sections.filter(s => s.id !== "career");
  const rightSection = portfolioData.sections.find(s => s.id === "career");

  return (
    <div className="flex justify-between items-end w-full border-black/5 pb-1">
      <div className="flex gap-6">
        {leftSections.map((section) => (
          <button
            key={section.id}
            onClick={() => onSectionChange(section.id)}
            className={`text-[11px] font-medium transition-colors relative pb-1 ${
              activeSection === section.id ? "text-black" : "text-muted/40 hover:text-black"
            }`}
          >
            {section.label}
            {activeSection === section.id && (
              <motion.div 
                layoutId="nav-underline"
                className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-black"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        ))}
      </div>
      
      {rightSection && (
        <button
          onClick={() => onSectionChange(rightSection.id)}
          className={`text-[11px] font-medium uppercase tracking-widest transition-colors ${
            activeSection === rightSection.id ? "text-black" : "text-muted/40 hover:text-black"
          }`}
        >
          {rightSection.label}
        </button>
      )}
    </div>
  );
};

export default NavBar;
