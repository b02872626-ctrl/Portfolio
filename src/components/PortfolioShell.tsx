"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import TopWidget from "./TopWidget";
import IdentityBlock from "./IdentityBlock";
import NavBar from "./NavBar";
import ContentStage from "./ContentStage";
import LocalTime from "./LocalTime";
import { portfolioData } from "@/data/portfolio";

const PortfolioShell = () => {
  const [activeSection, setActiveSection] = useState("design");

  return (
    <main className="min-h-screen w-full flex flex-col items-center pt-[240px] pb-32 px-8 md:px-12 animate-in fade-in duration-1000">
      <div className="w-full max-w-[760px] flex flex-col">
        
        {/* Top Row: Avatar Left, Widget Center, Time Right */}
        <div className="flex items-center justify-between w-full h-8 relative">
          {/* Avatar Left */}
          <div className="flex-shrink-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="w-8 h-8 rounded-full overflow-hidden bg-stage flex items-center justify-center border border-black/5"
            >
              <div className="w-full h-full bg-linear-to-br from-orange-200 to-pink-200" />
            </motion.div>
          </div>

          {/* Widget Center */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center h-full">
            <TopWidget data={portfolioData.music} />
          </div>
          
          {/* Time Right */}
          <div className="flex-shrink-0 flex items-center h-full">
            <LocalTime />
          </div>
        </div>

        {/* Identity Block */}
        <div className="mt-[48px]">
          <IdentityBlock name={portfolioData.name} role={portfolioData.role} />
        </div>

        {/* Navigation & Content Block */}
        <div className="mt-[64px] flex flex-col">
          <NavBar activeSection={activeSection} onSectionChange={setActiveSection} />
          <div className="mt-[28px]">
            <ContentStage activeSection={activeSection} data={portfolioData} />
          </div>
        </div>

      </div>
      
      <footer className="mt-20">
        <p className="text-[10px] text-muted/30 tracking-widest uppercase">
          © {new Date().getFullYear()} — Built with intention
        </p>
      </footer>
    </main>
  );
};

export default PortfolioShell;
